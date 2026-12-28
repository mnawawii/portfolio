#!/usr/bin/env node
/**
 * Build-time generator for /projects/tb-dashboard/.
 *
 * Reads all committed Batch Results Manifest v1 JSON files under data/manifests/,
 * verifies core v1 contract invariants, and emits src/data/tbDashboard.generated.json
 * so the Astro portfolio builds a 100% static dashboard with zero backend.
 *
 * Research use only — not a validated clinical diagnostic tool.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFESTS_DIR = path.join(ROOT, 'data', 'manifests');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'tbDashboard.generated.json');

const CANONICAL_DRUGS = [
  { code: 'RIF', name: 'rifampicin', display: 'Rifampicin', group: 'First-line' },
  { code: 'INH', name: 'isoniazid', display: 'Isoniazid', group: 'First-line' },
  { code: 'EMB', name: 'ethambutol', display: 'Ethambutol', group: 'First-line' },
  { code: 'PZA', name: 'pyrazinamide', display: 'Pyrazinamide', group: 'First-line' },
  { code: 'LEV', name: 'levofloxacin', display: 'Levofloxacin', group: 'Group A' },
  { code: 'MXF', name: 'moxifloxacin', display: 'Moxifloxacin', group: 'Group A' },
  { code: 'BDQ', name: 'bedaquiline', display: 'Bedaquiline', group: 'Group A' },
  { code: 'LZD', name: 'linezolid', display: 'Linezolid', group: 'Group A' },
  { code: 'CFZ', name: 'clofazimine', display: 'Clofazimine', group: 'Group B' },
  { code: 'CYC', name: 'cycloserine', display: 'Cycloserine', group: 'Group B' },
  { code: 'DLM', name: 'delamanid', display: 'Delamanid', group: 'Group C' },
  { code: 'PMD', name: 'pretomanid', display: 'Pretomanid', group: 'Group C' },
  { code: 'AMI', name: 'amikacin', display: 'Amikacin', group: 'Group C' },
  { code: 'STM', name: 'streptomycin', display: 'Streptomycin', group: 'Group C' },
  { code: 'ETH', name: 'ethionamide', display: 'Ethionamide', group: 'Group C' },
  { code: 'KAN', name: 'kanamycin', display: 'Kanamycin', group: 'Other' },
  { code: 'CAP', name: 'capreomycin', display: 'Capreomycin', group: 'Other' },
  { code: 'RFB', name: 'rifabutin', display: 'Rifabutin', group: 'Other' },
  { code: 'PAS', name: 'para-aminosalicylic_acid', display: 'Para-aminosalicylic acid', group: 'Group C' }
];
const VALID_DRUG_CODES = new Set(CANONICAL_DRUGS.map((d) => d.code));
const RESISTANT_DR_TYPES = new Set(['HR-TB', 'RR-TB', 'MDR-TB', 'Pre-XDR-TB', 'XDR-TB', 'Other']);

function assertManifestInvariants(manifest, filename) {
  if (manifest.schema_version !== '1.0.0') {
    throw new Error(`${filename}: expected schema_version "1.0.0", got ${manifest.schema_version}`);
  }
  const disc = String(manifest.disclaimer || '').toLowerCase();
  if (!disc.includes('not') || !disc.includes('diagnostic')) {
    throw new Error(`${filename}: missing mandatory non-diagnostic disclaimer`);
  }
  if (!Array.isArray(manifest.samples) || manifest.samples.length === 0) {
    throw new Error(`${filename}: samples array must be non-empty`);
  }
  const s = manifest.summary;
  if (s.total_samples !== manifest.samples.length) {
    throw new Error(`${filename}: summary.total_samples (${s.total_samples}) != samples.length (${manifest.samples.length})`);
  }

  const qcCounts = { PASS: 0, WARN: 0, FAIL: 0 };
  let hetFlagged = 0;
  for (const sample of manifest.samples) {
    const st = sample.qc?.status;
    if (!Object.prototype.hasOwnProperty.call(qcCounts, st)) {
      throw new Error(`${filename}: invalid qc.status "${st}" on ${sample.sample_id}`);
    }
    qcCounts[st]++;
    if (st === 'FAIL' && (sample.resistance || []).length > 0) {
      throw new Error(`${filename}: QC-FAIL sample ${sample.sample_id} must have empty resistance[]`);
    }
    if ((sample.heteroresistance_flags || []).length > 0) {
      hetFlagged++;
    }
    for (const r of sample.resistance || []) {
      if (!VALID_DRUG_CODES.has(r.drug_code)) {
        throw new Error(`${filename}: unknown drug_code "${r.drug_code}" on ${sample.sample_id}`);
      }
    }
  }
  if (s.qc_pass !== qcCounts.PASS || s.qc_warn !== qcCounts.WARN || s.qc_fail !== qcCounts.FAIL) {
    throw new Error(`${filename}: QC summary counts do not reconcile with samples[]`);
  }
  if (s.flagged_heteroresistance_samples !== hetFlagged) {
    throw new Error(`${filename}: flagged_heteroresistance_samples mismatch`);
  }
}

function main() {
  const metadataPath = path.join(MANIFESTS_DIR, 'manifest_metadata.json');
  const metadata = fs.existsSync(metadataPath)
    ? JSON.parse(fs.readFileSync(metadataPath, 'utf8'))
    : { batches: {}, sample_sites: {} };

  const files = fs
    .readdirSync(MANIFESTS_DIR)
    .filter((f) => f.startsWith('batch_') && f.endsWith('.manifest.v1.json'))
    .sort();

  if (files.length === 0) {
    throw new Error(`No batch_*.manifest.v1.json files found in ${MANIFESTS_DIR}`);
  }

  // Place CRyPTIC public baseline first, followed by synthetic demonstration batches
  const batchOrder = (name) => (name.includes('CRYPTIC') ? '0_' + name : '1_' + name);
  files.sort((a, b) => batchOrder(a).localeCompare(batchOrder(b)));

  const batches = [];
  const samples = [];
  const observedDrugCodes = new Set();

  for (const file of files) {
    const fullPath = path.join(MANIFESTS_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const sha256 = crypto.createHash('sha256').update(raw, 'utf8').digest('hex');
    const manifest = JSON.parse(raw);
    assertManifestInvariants(manifest, file);

    const bMeta = (metadata.batches && metadata.batches[manifest.batch_id]) || {};
    const batchAssays = Array.from(new Set(manifest.samples.map((x) => x.assay))).sort();
    const batchPlatforms = Array.from(new Set(manifest.samples.map((x) => x.platform))).sort();

    batches.push({
      batch_id: manifest.batch_id,
      label: bMeta.label || manifest.batch_id,
      cohort_type: bMeta.cohort_type || 'Batch Manifest',
      notes: bMeta.notes || '',
      assays: batchAssays,
      platforms: batchPlatforms,
      pipeline_name: manifest.pipeline_name,
      pipeline_version: manifest.pipeline_version,
      catalogue: manifest.catalogue,
      reference: {
        name: manifest.reference.name,
        accession: manifest.reference.accession,
        length_bp: manifest.reference.length_bp
      },
      generated_at_utc: manifest.generated_at_utc,
      total_samples: manifest.summary.total_samples,
      qc_pass: manifest.summary.qc_pass,
      qc_warn: manifest.summary.qc_warn,
      qc_fail: manifest.summary.qc_fail,
      flagged_heteroresistance_samples: manifest.summary.flagged_heteroresistance_samples,
      cluster_count: manifest.summary.cluster_count ?? null,
      source_file: `data/manifests/${file}`,
      source_sha256: sha256
    });

    for (const s of manifest.samples) {
      const site =
        (metadata.sample_sites && metadata.sample_sites[s.sample_id]) ||
        bMeta.default_site ||
        manifest.batch_id;

      const calls = {};
      const resistantDrugs = [];
      const uncertainDrugs = [];
      for (const r of s.resistance || []) {
        observedDrugCodes.add(r.drug_code);
        calls[r.drug_code] = r.call;
        if (r.call === 'R') resistantDrugs.push(r.drug_code);
        if (r.call === 'U') uncertainDrugs.push(r.drug_code);
      }

      const mainLineage = s.lineage && s.lineage.main_lineage ? s.lineage.main_lineage : 'Unassigned';
      const subLineage = s.lineage && s.lineage.sub_lineage ? s.lineage.sub_lineage : 'Unassigned';
      const mixedInfection = Boolean(s.lineage && s.lineage.mixed_infection);

      samples.push({
        sample_id: s.sample_id,
        batch_id: manifest.batch_id,
        batch_label: bMeta.label || manifest.batch_id,
        cohort_type: bMeta.cohort_type || 'Batch Manifest',
        site,
        platform: s.platform,
        assay: s.assay,
        qc_status: s.qc.status,
        qc_reasons: s.qc.reasons || [],
        mean_depth: s.qc.metrics.mean_depth ?? null,
        breadth_10x_pct: s.qc.metrics.breadth_10x_pct ?? null,
        pct_mapped: s.qc.metrics.pct_mapped ?? null,
        contamination_estimate_pct: s.qc.metrics.contamination_estimate_pct ?? null,
        dr_type: s.dr_type || (s.qc.status === 'FAIL' ? 'Not_Evaluated' : 'Susceptible'),
        main_lineage: mainLineage,
        sub_lineage: subLineage,
        mixed_infection: mixedInfection,
        cluster_id: s.cluster ? s.cluster.cluster_id : null,
        nearest_neighbour_id: s.cluster ? s.cluster.nearest_neighbour_id : null,
        nearest_neighbour_snp_distance: s.cluster ? s.cluster.nearest_neighbour_snp_distance : null,
        snp_threshold: s.cluster ? s.cluster.snp_threshold : null,
        calls,
        resistant_drugs: resistantDrugs,
        uncertain_drugs: uncertainDrugs,
        heteroresistance_flags: (s.heteroresistance_flags || []).map((f) => ({
          drug_code: f.drug_code,
          gene: f.gene,
          hgvs: f.hgvs,
          allele_frequency: f.allele_frequency,
          depth: f.depth,
          who_confidence_grade: f.who_confidence_grade,
          source: f.source,
          note: f.note || null
        })),
        report_path: (s.artifacts && s.artifacts.report) || null
      });
    }
  }

  const drugCatalog = CANONICAL_DRUGS.filter((d) => observedDrugCodes.has(d.code));

  // Compute aggregate totals for SSR rendering and automated consistency verification
  let qcPass = 0;
  let qcWarn = 0;
  let qcFail = 0;
  let resistantSamples = 0;
  let hetFlaggedSamples = 0;
  let clusteredSamples = 0;
  const drugCounts = {};
  for (const d of drugCatalog) {
    drugCounts[d.code] = { R: 0, U: 0, S: 0, evaluated: 0 };
  }
  const lineageCounts = {};
  const clusterGroups = new Map();

  for (const s of samples) {
    if (s.qc_status === 'PASS') qcPass++;
    else if (s.qc_status === 'WARN') qcWarn++;
    else if (s.qc_status === 'FAIL') qcFail++;

    if (s.qc_status !== 'FAIL' && (s.resistant_drugs.length > 0 || RESISTANT_DR_TYPES.has(s.dr_type))) {
      resistantSamples++;
    }
    if (s.heteroresistance_flags.length > 0) {
      hetFlaggedSamples++;
    }

    lineageCounts[s.main_lineage] = (lineageCounts[s.main_lineage] || 0) + 1;

    for (const [dc, call] of Object.entries(s.calls)) {
      if (!drugCounts[dc]) continue;
      drugCounts[dc][call]++;
      drugCounts[dc].evaluated++;
    }

    if (s.cluster_id) {
      clusteredSamples++;
      const key = `${s.batch_id}::${s.cluster_id}`;
      if (!clusterGroups.has(key)) {
        clusterGroups.set(key, {
          batch_id: s.batch_id,
          cluster_id: s.cluster_id,
          snp_threshold: s.snp_threshold,
          members: [],
          min_nn_snp: null,
          max_nn_snp: null,
          lineages: new Set(),
          dr_types: new Set()
        });
      }
      const grp = clusterGroups.get(key);
      grp.members.push(s.sample_id);
      if (s.nearest_neighbour_snp_distance !== null) {
        grp.min_nn_snp = grp.min_nn_snp === null ? s.nearest_neighbour_snp_distance : Math.min(grp.min_nn_snp, s.nearest_neighbour_snp_distance);
        grp.max_nn_snp = grp.max_nn_snp === null ? s.nearest_neighbour_snp_distance : Math.max(grp.max_nn_snp, s.nearest_neighbour_snp_distance);
      }
      grp.lineages.add(s.sub_lineage);
      grp.dr_types.add(s.dr_type);
    }
  }

  const clusters = Array.from(clusterGroups.values()).map((g) => ({
    batch_id: g.batch_id,
    cluster_id: g.cluster_id,
    snp_threshold: g.snp_threshold,
    member_count: g.members.length,
    members: g.members,
    min_nn_snp: g.min_nn_snp,
    max_nn_snp: g.max_nn_snp,
    lineages: Array.from(g.lineages).sort(),
    dr_types: Array.from(g.dr_types).sort()
  }));

  const payload = {
    schema_version: '1.0.0',
    disclaimer:
      'Research use only — generated deterministically at build time from committed Results Manifest v1 files; not a validated clinical diagnostic tool.',
    drug_catalog: drugCatalog,
    batches,
    filter_options: {
      batches: batches.map((b) => ({ id: b.batch_id, label: b.label })),
      sites: Array.from(new Set(samples.map((s) => s.site))).sort(),
      assays: Array.from(new Set(samples.map((s) => s.assay))).sort(),
      lineages: Array.from(new Set(samples.map((s) => s.main_lineage))).sort()
    },
    totals: {
      total_samples: samples.length,
      qc_pass: qcPass,
      qc_warn: qcWarn,
      qc_fail: qcFail,
      qc_pass_rate_pct: Number(((qcPass / samples.length) * 100).toFixed(1)),
      resistant_samples: resistantSamples,
      flagged_heteroresistance_samples: hetFlaggedSamples,
      clustered_samples: clusteredSamples,
      cluster_group_count: clusters.length,
      drug_counts: drugCounts,
      lineage_counts: Object.fromEntries(Object.entries(lineageCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))),
      clusters
    },
    samples
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `Built ${path.relative(ROOT, OUT_FILE)}: ${batches.length} batches, ${samples.length} samples ` +
      `(QC PASS=${qcPass}, WARN=${qcWarn}, FAIL=${qcFail}, HET=${hetFlaggedSamples}, CLUSTERS=${clusters.length})`
  );
}

main();
