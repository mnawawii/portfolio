import somaticMetrics from './somaticMetrics.generated.json';

const somaticPooled = somaticMetrics.phase3_held_out_pooled;
const somaticLod10 = somaticMetrics.phase4_lod_by_effective_vaf.find((r) => r.effective_vaf_bin === '0.10-0.20');
const somaticBestCfg = somaticMetrics.phase4_config_comparison.find((r) => r.configuration === 'Consensus_Intersection_PASS');

export interface VcfVariantRow {
  chrom: string;
  pos: number;
  ref: string;
  alt: string;
  qual: number;
  dp: number;
  gt: string;
  filter: string;
}

export interface PipelinePreviewData {
  displayPath: string;
  multiqcPath: string;
  iframeTitle: string;
  caption: string;
  vcfCommand: string;
  validationNote: string;
  validationSummary: string;
  variants: VcfVariantRow[];
}

export interface ProjectFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface FeaturedProjectItem {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  metrics?: ProjectMetric[];
  figures?: ProjectFigure[];
  pipelinePreview?: PipelinePreviewData;
  tools: string[];
  /** Internal path to a dedicated case study page (resolved via withBase). */
  caseStudyUrl?: string;
  /** Optional internal path to the build-time static dashboard (resolved via withBase). */
  dashboardUrl?: string;
  /** Optional internal path to a standalone HTML report (resolved via withBase). */
  reportUrl?: string;
  /** Public repository URL. */
  repoUrl: string;
}

export interface CompactProjectItem {
  id: string;
  title: string;
  description: string;
  tools: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface ProjectsSectionData {
  heading: string;
  otherHeading: string;
  labels: {
    tools: string;
    caseStudyLink: string;
    dashboardLink: string;
    reportLink: string;
    demoLink: string;
    repoLink: string;
  };
  featured: FeaturedProjectItem[];
  other: CompactProjectItem[];
}

export const projectsSection: ProjectsSectionData = {
  heading: 'Projects',
  otherHeading: 'Other projects in the series & prior work',
  labels: {
    tools: 'Tools',
    caseStudyLink: 'Read full case study',
    dashboardLink: 'Open static dashboard',
    reportLink: 'Open HTML report',
    demoLink: 'Live demo',
    repoLink: 'GitHub repository'
  },
  featured: [
    {
      id: 'somatic-oncology-series',
      title: 'Somatic Oncology Genomics Series: Calling, SEQC2 Benchmarking, Tiering, Reporting & Run QC',
      subtitle: '6 Connected Repos · Nextflow DSL2 · SEQC2 v1.2.1 · AMP/ASCO/CAP-Inspired · Research Use Only',
      paragraphs: [
        'I designed and built a connected six-repository somatic oncology portfolio (onco-contracts, nf-somatic-calling, somatic-benchmark, variant-tiering, somatic-report, and ngs-run-qc-monitor) that traces tumor/normal sequencing from a validated Samplesheet v1 CSV through QC-gated somatic calling (GATK4 Mutect2 + Strelka2 consensus, germline sample-swap fingerprinting, Ensembl VEP), accuracy validation against the public SEQC2 HCC1395/HCC1395BL truth set (v1.2.1), versioned YAML AMP/ASCO/CAP-inspired variant tiering with curator review logs, manifest-only print-ready HTML reports, and Levey-Jennings Westgard run QC monitoring with LIMS-Target file exchange.',
        `All displayed numbers are read directly from committed result manifests (somaticMetrics.generated.json). On the held-out four-center SEQC2 chr17 WES subset (EA, IL, NC, LL; N=${somaticPooled.tp + somaticPooled.fn} truth evaluations via rtg vcfeval 3.13 with the Fang et al. >5% VAF FP rule), Mutect2 achieved ${(somaticPooled.recall * 100).toFixed(1)}% recall (95% CI ${(somaticPooled.recall_ci95[0] * 100).toFixed(1)}–${(somaticPooled.recall_ci95[1] * 100).toFixed(1)}%) and ${(somaticPooled.precision * 100).toFixed(1)}% precision (F1 ${(somaticPooled.f1 * 100).toFixed(1)}%). Seeded in-silico dilutions on IL_1 (107.3× depth) reached ${((somaticLod10?.sensitivity ?? 0) * 100).toFixed(1)}% SNV sensitivity at 10–20% effective VAF, and Mutect2 ∩ Strelka2 intersection consensus lifted precision to ${((somaticBestCfg?.precision ?? 0) * 100).toFixed(1)}% (F1 ${((somaticBestCfg?.f1 ?? 0) * 100).toFixed(1)}%).`,
        'Research Use Only (RUO): Built strictly on public cell-line data (HCC1395/HCC1395BL) and synthetic negative controls; in-silico BAM dilution is not a physical mixture, and full-exome runs are marked for larger compute (>=16 GiB RAM).'
      ],
      metrics: [
        {
          label: 'Held-out recall',
          value: `${(somaticPooled.recall * 100).toFixed(1)}%`,
          note: `4 centers (N=${somaticPooled.tp + somaticPooled.fn}, chr17 WES)`
        },
        {
          label: 'Held-out precision',
          value: `${(somaticPooled.precision * 100).toFixed(1)}%`,
          note: `F1 ${(somaticPooled.f1 * 100).toFixed(1)}% (VAF>5% FP rule)`
        },
        {
          label: 'LoD (10–20% VAF)',
          value: `${((somaticLod10?.sensitivity ?? 0) * 100).toFixed(1)}%`,
          note: 'In-silico SNV @ 107.3× depth'
        },
        {
          label: 'Consensus F1',
          value: `${((somaticBestCfg?.f1 ?? 0) * 100).toFixed(1)}%`,
          note: 'Mutect2 ∩ Strelka2 (1 FP)'
        }
      ],
      figures: [
        {
          src: 'previews/somatic-oncology/pr_curve.svg',
          alt: 'Precision-recall curve across Mutect2 TLOD thresholds on held-out SEQC2 chr17 WES',
          caption: 'Held-out SEQC2 chr17 WES Precision–Recall curve (4 centers, rtg vcfeval 3.13).'
        },
        {
          src: 'previews/somatic-oncology/lod_purity_curve.svg',
          alt: 'In-silico tumor purity dilution curve from 5 percent to 100 percent tumor purity',
          caption: 'Seeded in-silico purity dilution curve on IL_1 (107.3× depth; not a physical mixture).'
        }
      ],
      tools: [
        'Nextflow DSL2',
        'GATK4 Mutect2',
        'Strelka2 + Manta',
        'Ensembl VEP 116',
        'RTG Tools vcfeval',
        'AMP/ASCO/CAP-Inspired YAML',
        'Levey-Jennings / Westgard'
      ],
      caseStudyUrl: 'projects/somatic-oncology/',
      dashboardUrl: 'previews/somatic-oncology/qc_monitor_dashboard.html',
      reportUrl: 'previews/somatic-oncology/case_report_example.html',
      repoUrl: 'https://github.com/mnawawii'
    },
    {
      id: 'tb-drug-resistance-pipeline',
      title: 'Mycobacterium tuberculosis WGS Drug-Resistance Prediction, QC Gate & Reporting Pipeline',
      subtitle: 'Stage 03–06 · Nextflow DSL2 · Digest-Pinned BioContainers · Shared v1.0.0 Contracts',
      paragraphs: [
        'I built a containerized Nextflow DSL2 workflow to take M. tuberculosis sequencing reads from a versioned Samplesheet v1 CSV through a formal pre-interpretation QC gate (H37Rv coverage + Kraken2 2.17.2 contamination check), TB-Profiler 7.0.1 (pinned WHO v3 catalogue, commit 618cf0ff), independent WHO v3 VCF re-annotation, exploratory FreeBayes heteroresistance screening, masked core-SNP phylogeny (IQ-TREE 3.1.4), and manifest-only WCAG AA HTML reports. Core preprocessing and QC modules are reused directly from nf-variant-calling v2.0.0 via a SHA-256 lockfile. This is a research project built on public and synthetic data, not a validated clinical diagnostic tool.',
        'On the 30-isolate public CRyPTIC Consortium baseline (8 sites), one isolate (ERR2184327) failed the genome coverage check (87.29% at ≥10×) due to GC-bias dropout and was blocked from interpretation. Across the remaining 29 isolates and 6 antibiotics, predictions matched broth microdilution pDST in 155/174 tests (89.1% overall; sensitivity: RIF 95.5%, INH 94.1%, EMB 87.5%, LEV 87.5%, MXF 85.7%, AMI 66.7%). All 19 discordant calls came from 6 isolates, pointing to two suspected sample swaps, sub-threshold embB p.Gln497Arg heteroresistance (9.18% AF, depth 98×), and borderline gyrA MICs. Outputs feed the build-time static dashboard (4 batches, 42 isolates) and import cleanly back into the LIMS simulation.',
        'To make the workflow accessible to non-technical laboratory users without terminal commands, I am also building TB-Guard (Under Active Development / Beta) — a cross-platform Electron + React desktop workbench (Linux .rpm/.AppImage/.deb, macOS .dmg, Windows .exe + WSL2) with English/Indonesian language switching, automated FASTQ pairing, WGS and tNGS (Deeplex Myc-TB) modes, a full 13-drug WHO v3 resistance matrix, and monochrome A4 print-to-PDF reports.'
      ],
      metrics: [
        { label: 'CRyPTIC baseline', value: '29 / 30', note: '1 QC-FAIL (ERR2184327)' },
        { label: 'pDST concordance', value: '89.1%', note: '155 / 174 drug tests' },
        { label: 'Dashboard cohorts', value: '42 isolates', note: '4 validated v1 manifests' },
        { label: 'Automated tests', value: '46 + 5', note: 'Python + live nf-test' }
      ],
      figures: [
        {
          src: 'previews/tb-drug-resistance/performance_wilson_ci.svg',
          alt: 'Forest plot of sensitivity and specificity with 95 percent Wilson confidence intervals across six drugs',
          caption: 'Sensitivity and specificity with 95% Wilson CIs across 6 drugs (n = 29 QC-passing CRyPTIC isolates).'
        },
        {
          src: 'previews/tb-drug-resistance/qc_coverage_depth.svg',
          alt: 'Scatter plot of genome median depth versus genome breadth at 10x depth highlighting ERR2184327 below the 95 percent cutoff',
          caption: 'WGS QC gate: 29/30 passed; ERR2184327 excluded at 87.29% breadth ≥10×.'
        }
      ],
      tools: [
        'Nextflow DSL2',
        'Docker (Digest-Pinned)',
        'TB-Profiler 7.0.1 (who_v3)',
        'Kraken2 2.17.2',
        'FreeBayes 1.3.10',
        'IQ-TREE 3.1.4',
        'JSON Schema v1',
        'Python 3',
        'nf-test',
        'Electron + React (TB-Guard Beta)'
      ],
      caseStudyUrl: 'projects/tb-drug-resistance/',
      dashboardUrl: 'projects/tb-dashboard/',
      reportUrl: 'previews/tb-drug-resistance/tb_resistance_report.html',
      repoUrl: 'https://github.com/mnawawii/tb-drug-resistance-pipeline'
    },
    {
      id: 'nf-variant-calling',
      title: 'Paired-End Variant Calling Pipeline, Shared DSL2 Library & VariantFlow Desktop App',
      subtitle: 'Stage 02 · Nextflow DSL2 v2.1.0 · BWA-MEM Markdup · BCFtools Norm/Merge · VariantFlow UI (Beta)',
      paragraphs: [
        'I built and upgraded this short-read paired-end variant calling pipeline into a modular, digest-pinned Nextflow DSL2 library (v2.1.0) featuring PCR duplicate marking (samtools fixmate + markdup), normalized VCF calling (bcftools norm + sort), configurable ploidy (1 for haploid/bacteria, 2 for diploid), optional target regions (--regions_bed) and functional annotation (--gff via bcftools csq), cohort VCF merging with unified TSV summaries, Podman/Docker/Singularity profiles, and execution reports.',
        'Every module is verified with nf-test alongside a deterministic synthetic PE150 CI test (seed 42, 50 kb reference, 5 planted homozygous SNPs — 5/5 recovered cleanly). To make the pipeline accessible without CLI commands, I also built VariantFlow (desktop-app/, Beta) — a cross-platform Electron + React desktop workbench with an emerald-slate theme, EN/ID toggle, bundled 50 kb sample dataset, persistent run history with Hold-to-Confirm delete & instant work/ cache cleanup, interactive Variant Explorer, Excel CSV export, MultiQC launcher, and monochrome A4 PDF reports.'
      ],
      pipelinePreview: {
        displayPath: 'mnawawii/nf-variant-calling v2.1.0 · nextflow run main.nf -profile test,docker',
        multiqcPath: 'previews/nf-variant-calling/multiqc_report.html',
        iframeTitle: 'MultiQC report for nf-variant-calling synthetic test run',
        caption:
          'Switch between the workflow diagram, the MultiQC v1.35 report from the synthetic test run, and the filtered VCF table.',
        vcfCommand: 'bcftools view -H results/variants/sample1.filtered.vcf.gz',
        validationNote:
          'Functional test on synthetic data: 50 kb chr1 reference with 5 planted homozygous SNPs (all 5 recovered).',
        validationSummary:
          '20.0× synthetic PE150 reads (3,333 pairs, seed 42) · 6,666/6,666 reads mapped · 5/5 planted SNPs recovered.',
        variants: [
          {
            chrom: 'chr1',
            pos: 5000,
            ref: 'C',
            alt: 'T',
            qual: 225.4,
            dp: 25,
            gt: '1/1',
            filter: 'PASS'
          },
          {
            chrom: 'chr1',
            pos: 15000,
            ref: 'A',
            alt: 'G',
            qual: 225.4,
            dp: 20,
            gt: '1/1',
            filter: 'PASS'
          },
          {
            chrom: 'chr1',
            pos: 25000,
            ref: 'G',
            alt: 'A',
            qual: 225.4,
            dp: 17,
            gt: '1/1',
            filter: 'PASS'
          },
          {
            chrom: 'chr1',
            pos: 35000,
            ref: 'C',
            alt: 'A',
            qual: 225.4,
            dp: 15,
            gt: '1/1',
            filter: 'PASS'
          },
          {
            chrom: 'chr1',
            pos: 45000,
            ref: 'T',
            alt: 'G',
            qual: 225.4,
            dp: 20,
            gt: '1/1',
            filter: 'PASS'
          }
        ]
      },
      tools: [
        'Nextflow DSL2',
        'Docker / Podman / Singularity',
        'BWA-MEM 0.7.19',
        'Samtools 1.22.1 (markdup)',
        'BCFtools 1.25 (norm/csq/merge)',
        'FastQC 0.13.0',
        'fastp 1.4.0',
        'MultiQC 1.35',
        'nf-test',
        'Electron + React (VariantFlow Beta)'
      ],
      repoUrl: 'https://github.com/mnawawii/nf-variant-calling'
    }
  ],
  other: [
    {
      id: 'lims-sample-simulation',
      title: 'Stage 01 & Loopback — Laboratory Sample Management LIMS (Browser Simulation)',
      description:
        'A zero-dependency static client-side LIMS on 100% synthetic data tracking 9×9 cryobox slots, tube volumes, freeze-thaw cycles, and sequencing linkage. Lab Officers export schema-validated Samplesheet v1 CSVs for Nextflow and import Batch Results Manifest v1 JSON or flattened CSVs back onto sample records with full audit trails; Researcher view deterministically masks sample IDs (RES-####), patient names, neighbour IDs, report paths, and logs. Verified in a live LIMS → Docker pipeline → LIMS round-trip (batch LIMS-RT-01, 8/8 Node tests).',
      tools: ['HTML', 'CSS', 'Vanilla JS', 'Samplesheet v1', 'Results Manifest v1', 'Node Test CI'],
      demoUrl: 'https://mnawawii.github.io/lims-simulation/',
      repoUrl: 'https://github.com/mnawawii/lims-simulation'
    },
    {
      id: 'tngs-batch-rmarkdown-pipeline',
      title: 'TB Targeted NGS Batch Reporting (RC3ID · Public Synthetic Manifest Adapter)',
      description:
        'At RC3ID, I built a private R Markdown workflow combining Deeplex Myc-TB outputs, Illumina MiSeq i100 Plus run metrics, and lab sheets against the WHO mutation catalogue (v2) across 24+ samples. Keeping real lab data strictly private, I published a parameterized R Markdown template and synthetic tNGS manifest (SYNTHETIC-TNGS-01) in tb-drug-resistance-pipeline so WGS and tNGS amplicon assays share identical v1 manifest semantics and report layouts.',
      tools: ['R Markdown', 'Deeplex Myc-TB', 'MiSeq i100 Plus', 'Results Manifest v1', 'WHO Catalogue'],
      repoUrl: 'https://github.com/mnawawii/tb-drug-resistance-pipeline/tree/main/reports/tngs_rmarkdown'
    },
    {
      id: 'stingless-bee-dna-barcoding',
      title: 'Stingless Bee Food Plant DNA Barcoding (B.Sc. Thesis)',
      description:
        'For my undergraduate thesis at Universitas Padjadjaran, I used ITS2 and trnH-psbA DNA barcoding to identify food plants of the stingless bee (Tetragonula laeviceps Smith, 1857) in Sumedang Regency, West Java. I handled DNA extraction, PCR, and Sanger sequencing, then edited and checked the sequences in BioEdit, MEGA12, and BLAST.',
      tools: ['ITS2', 'trnH-psbA', 'Sanger Sequencing', 'MEGA12', 'BioEdit', 'BLAST']
    },
    {
      id: 'kobi-darwin-core-curation',
      title: 'Biodiversity Occurrence Curation in Darwin Core (KOBI)',
      description:
        'For Konsorsium Biologi Indonesia (KOBI), I checked species names against taxonomic references and mapped inconsistent occurrence spreadsheets into standard Darwin Core tables. I validated and standardized thousands of species records so they could be combined and reused across datasets.',
      tools: ['Darwin Core', 'Taxonomy Validation', 'Excel', 'QGIS']
    }
  ]
};
