import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFESTS_DIR = path.join(ROOT, 'data', 'manifests');
const GENERATED_PATH = path.join(ROOT, 'src', 'data', 'tbDashboard.generated.json');
const BUILT_HTML_PATH = path.join(ROOT, 'dist', 'projects', 'tb-dashboard', 'index.html');

const RESISTANT_DR_TYPES = new Set(['HR-TB', 'RR-TB', 'MDR-TB', 'Pre-XDR-TB', 'XDR-TB', 'Other']);

function aggregateRawManifests() {
  const files = fs
    .readdirSync(MANIFESTS_DIR)
    .filter((f) => f.startsWith('batch_') && f.endsWith('.manifest.v1.json'))
    .sort();
  assert.ok(files.length >= 1, 'Expected at least one committed batch manifest');

  let totalSamples = 0;
  let qcPass = 0;
  let qcWarn = 0;
  let qcFail = 0;
  let resistantSamples = 0;
  let hetSamples = 0;
  let clusteredSamples = 0;
  const clusterKeys = new Set();
  const drugCounts = {};
  const lineageCounts = {};

  for (const file of files) {
    const m = JSON.parse(fs.readFileSync(path.join(MANIFESTS_DIR, file), 'utf8'));
    assert.equal(m.schema_version, '1.0.0', `${file}: invalid schema_version`);
    assert.equal(m.summary.total_samples, m.samples.length, `${file}: total_samples mismatch`);

    for (const s of m.samples) {
      totalSamples++;
      if (s.qc.status === 'PASS') qcPass++;
      else if (s.qc.status === 'WARN') qcWarn++;
      else if (s.qc.status === 'FAIL') qcFail++;
      else assert.fail(`Unexpected qc.status ${s.qc.status}`);

      if (s.qc.status === 'FAIL') {
        assert.equal((s.resistance || []).length, 0, `${file} ${s.sample_id}: QC-FAIL must have empty resistance`);
      }

      const hasR = (s.resistance || []).some((r) => r.call === 'R');
      if (s.qc.status !== 'FAIL' && (hasR || RESISTANT_DR_TYPES.has(s.dr_type))) {
        resistantSamples++;
      }
      if ((s.heteroresistance_flags || []).length > 0) {
        hetSamples++;
      }
      const lin = (s.lineage && s.lineage.main_lineage) || 'Unassigned';
      lineageCounts[lin] = (lineageCounts[lin] || 0) + 1;

      for (const r of s.resistance || []) {
        if (!drugCounts[r.drug_code]) {
          drugCounts[r.drug_code] = { R: 0, U: 0, S: 0, evaluated: 0 };
        }
        drugCounts[r.drug_code][r.call]++;
        drugCounts[r.drug_code].evaluated++;
      }

      if (s.cluster && s.cluster.cluster_id) {
        clusteredSamples++;
        clusterKeys.add(`${m.batch_id}::${s.cluster.cluster_id}`);
      }
    }
  }

  return {
    batchCount: files.length,
    totalSamples,
    qcPass,
    qcWarn,
    qcFail,
    qcPassRatePct: Number(((qcPass / totalSamples) * 100).toFixed(1)),
    resistantSamples,
    hetSamples,
    clusteredSamples,
    clusterGroupCount: clusterKeys.size,
    drugCounts,
    lineageCounts
  };
}

function extractMetricFromHtml(html, metricName) {
  const rx = new RegExp(`data-metric="${metricName}"[^>]*>([^<]+)<`);
  const match = html.match(rx);
  assert.ok(match, `Missing data-metric="${metricName}" in built HTML`);
  return match[1].trim();
}

function extractDrugCellFromHtml(html, attr, code) {
  const rx = new RegExp(`data-drug-${attr}="${code}"[^>]*>([^<]+)<`);
  const match = html.match(rx);
  assert.ok(match, `Missing data-drug-${attr}="${code}" in built HTML`);
  return Number(match[1].trim());
}

test('Generated dashboard JSON matches raw committed Batch Results Manifest v1 files identically', () => {
  const expected = aggregateRawManifests();
  const generated = JSON.parse(fs.readFileSync(GENERATED_PATH, 'utf8'));

  assert.equal(generated.batches.length, expected.batchCount);
  assert.equal(generated.samples.length, expected.totalSamples);
  assert.equal(generated.totals.total_samples, expected.totalSamples);
  assert.equal(generated.totals.qc_pass, expected.qcPass);
  assert.equal(generated.totals.qc_warn, expected.qcWarn);
  assert.equal(generated.totals.qc_fail, expected.qcFail);
  assert.equal(generated.totals.qc_pass_rate_pct, expected.qcPassRatePct);
  assert.equal(generated.totals.resistant_samples, expected.resistantSamples);
  assert.equal(generated.totals.flagged_heteroresistance_samples, expected.hetSamples);
  assert.equal(generated.totals.clustered_samples, expected.clusteredSamples);
  assert.equal(generated.totals.cluster_group_count, expected.clusterGroupCount);

  assert.deepEqual(generated.totals.lineage_counts, expected.lineageCounts);
  assert.deepEqual(generated.totals.drug_counts, expected.drugCounts);
});

test('Built static HTML (/projects/tb-dashboard/index.html) displays exact manifest numbers and RUO notice', () => {
  assert.ok(fs.existsSync(BUILT_HTML_PATH), `Expected built page at ${BUILT_HTML_PATH} — run npm run build first`);
  const html = fs.readFileSync(BUILT_HTML_PATH, 'utf8');
  const expected = aggregateRawManifests();

  assert.match(html, /Research Use Only/i);
  assert.match(html, /Not a Validated Clinical Diagnostic/i);

  assert.equal(Number(extractMetricFromHtml(html, 'total_samples')), expected.totalSamples);
  assert.equal(Number(extractMetricFromHtml(html, 'qc_pass')), expected.qcPass);
  assert.equal(Number(extractMetricFromHtml(html, 'qc_warn')), expected.qcWarn);
  assert.equal(Number(extractMetricFromHtml(html, 'qc_fail')), expected.qcFail);
  assert.equal(extractMetricFromHtml(html, 'qc_pass_rate_pct'), `${expected.qcPassRatePct}%`);
  assert.equal(Number(extractMetricFromHtml(html, 'resistant_samples')), expected.resistantSamples);
  assert.equal(Number(extractMetricFromHtml(html, 'flagged_heteroresistance_samples')), expected.hetSamples);
  assert.equal(Number(extractMetricFromHtml(html, 'clustered_samples')), expected.clusteredSamples);
  assert.equal(Number(extractMetricFromHtml(html, 'cluster_group_count')), expected.clusterGroupCount);

  for (const [code, counts] of Object.entries(expected.drugCounts)) {
    assert.equal(extractDrugCellFromHtml(html, 'r', code), counts.R, `${code} R mismatch in HTML`);
    assert.equal(extractDrugCellFromHtml(html, 'u', code), counts.U, `${code} U mismatch in HTML`);
    assert.equal(extractDrugCellFromHtml(html, 's', code), counts.S, `${code} S mismatch in HTML`);
  }

  for (const [lin, count] of Object.entries(expected.lineageCounts)) {
    const escaped = lin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = html.match(new RegExp(`data-lineage-count="${escaped}"[^>]*>([^<]+)<`));
    assert.ok(m, `Missing lineage count for ${lin} in built HTML`);
    assert.equal(Number(m[1].trim()), count, `Lineage ${lin} count mismatch in HTML`);
  }
});
