export interface ProjectPreview {
  imageSrc: string;
  imageAlt: string;
  caption: string;
  displayUrl: string;
  interactiveUrl?: string;
  iframeTitle: string;
}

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
  validationBadge: string;
  validationSummary: string;
  variants: VcfVariantRow[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary?: string;
  isSample: boolean;
  problem: string;
  approach: string;
  result: string;
  tools: string[];
  preview?: ProjectPreview;
  pipelinePreview?: PipelinePreviewData;
  /** Optional internal path to a dedicated case study page (opens in same tab via withBase). */
  caseStudyUrl?: string;
  /** Replace 'TODO' with a live demo URL or in-page preview anchor when available. */
  demoUrl?: string;
  /** Replace 'TODO' with a public repository URL when available. */
  repoUrl: string;
}

export interface ProjectsSectionData {
  heading: string;
  subheading: string;
  sampleBadge: string;
  sampleDisclaimer: string;
  labels: {
    problem: string;
    approach: string;
    result: string;
    tools: string;
    caseStudyLink: string;
    demoLink: string;
    previewLink: string;
    repoLink: string;
    interactivePreview: string;
    staticPreview: string;
  };
  items: ProjectItem[];
}

export const projectsSection: ProjectsSectionData = {
  heading: 'Projects',
  subheading:
    'Selected bioinformatics, laboratory systems, and molecular data workflows presented in a Problem, Approach, and Result structure.',
  sampleBadge: 'SAMPLE',
  sampleDisclaimer:
    'Some cards below are sample placeholders illustrating the project layout.',
  labels: {
    problem: 'Problem',
    approach: 'Approach',
    result: 'Result',
    tools: 'Tools',
    caseStudyLink: 'Read case study',
    demoLink: 'Live demo',
    previewLink: 'Live preview',
    repoLink: 'View repository',
    interactivePreview: 'Interactive preview',
    staticPreview: 'Static preview'
  },
  items: [
    {
      id: 'tb-drug-resistance-pipeline',
      title: 'Mycobacterium tuberculosis WGS Drug-Resistance Prediction & pDST Validation',
      summary:
        'Reproducible Nextflow DSL2 + BioContainers pipeline predicting M. tuberculosis drug resistance with TB-Profiler (WHO v3) and validating calls against public CRyPTIC Consortium pDST across 30 global isolates (research project, not a diagnostic tool).',
      isSample: false,
      problem:
        'Genotypic drug-resistance prediction from Mycobacterium tuberculosis whole-genome sequencing requires version-pinned tools, objective WGS QC gating, and rigorous statistical benchmarking against phenotypic drug susceptibility testing (pDST) to expose discordances such as heteroresistance, borderline MICs, and pre-analytical sample swaps.',
      approach:
        'Selected a reproducible 30-isolate stratified cohort (8 Susceptible, 5 RR-TB, 9 MDR-TB, 6 pre-XDR-TB, 2 XDR-TB across 8 CRyPTIC sites) with MD5-verified ENA Illumina reads, built a Nextflow DSL2 + Docker pipeline (FastQC, fastp, TB-Profiler 7.0.1 with pinned who_v3 commit 618cf0ff, samtools depth QC flagging, collate, MultiQC, and GitHub Actions CI), and implemented unit-tested Python validation computing 95% Wilson CIs and hypothesis-labelled discordant case analysis.',
      result:
        'Processed 30/30 isolates cleanly (29/30 passed WGS QC; 1 flagged for GC-bias dropout at 87.3% >=10x breadth), achieving 89.1% overall concordance (155/174 tests across 6 drugs; RIF sensitivity 95.5%, INH 94.1%, EMB 87.5%, LEV 87.5%, MXF 85.7%, AMI 66.7%) and tracing all 19 discordant calls to 6 isolates including suspected sample swaps, sub-threshold embB Q497R heteroresistance (9.2% AF), and borderline gyrA MICs.',
      tools: [
        'Nextflow DSL2',
        'Docker',
        'TB-Profiler 7.0.1',
        'WHO v3',
        'FastQC',
        'fastp',
        'MultiQC',
        'Python',
        'GitHub Actions'
      ],
      caseStudyUrl: 'projects/tb-drug-resistance/',
      repoUrl: 'https://github.com/mnawawii/tb-drug-resistance-pipeline'
    },
    {
      id: 'nf-variant-calling',
      title: 'Reproducible Variant Calling Pipeline (nf-variant-calling)',
      summary:
        'Modular Nextflow DSL2 + Biocontainers pipeline for paired-end WGS/WES variant calling with automated synthetic validation and CI/CD.',
      isSample: false,
      pipelinePreview: {
        displayPath: 'mnawawii/nf-variant-calling · nextflow run main.nf -profile test,docker',
        multiqcPath: 'previews/nf-variant-calling/multiqc_report.html',
        iframeTitle: 'Interactive MultiQC Report for nf-variant-calling',
        caption:
          'Explore the DSL2 workflow DAG, inspect the static MultiQC v1.35 report generated from the synthetic test run, or verify the 5/5 recovered homozygous SNPs in the filtered VCF.',
        vcfCommand: 'bcftools view -H results/variants/sample1.filtered.vcf.gz',
        validationBadge: '5/5 Ground-Truth SNPs Recovered · 0 False Positives',
        validationSummary:
          'Synthetic 50 kb chr1 reference · 20.0x PE150 (3,333 pairs, seed 42) · 100.0% mapped · Validated automatically via GitHub Actions CI.',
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
      problem:
        'Ad-hoc shell scripts for paired-end short-read variant calling frequently suffer from unpinned tool versions, fragile environment dependencies, and a lack of automated ground-truth regression checks.',
      approach:
        'Engineered a modular Nextflow DSL2 pipeline pairing CSV samplesheet ingestion with version-pinned BioContainers (FastQC, fastp, BWA-MEM + Samtools, BCFtools, and MultiQC), a deterministic Python stdlib synthetic read generator with 5 planted homozygous SNPs, and GitHub Actions CI.',
      result:
        'Achieved 100% read alignment (6,666/6,666 properly paired reads) and 5/5 ground-truth SNP recovery with 0 false positives in automated Docker CI runs, outputting indexed VCFs and an interactive MultiQC report.',
      tools: [
        'Nextflow DSL2',
        'Docker',
        'BWA-MEM',
        'BCFtools',
        'FastQC',
        'MultiQC',
        'GitHub Actions'
      ],
      demoUrl: '#nf-variant-calling-preview',
      repoUrl: 'https://github.com/mnawawii/nf-variant-calling'
    },
    {
      id: 'lims-sample-simulation',
      title: 'Laboratory Sample Management LIMS (Interactive Simulation)',
      isSample: false,
      preview: {
        imageSrc: 'images/lims-ui-preview.webp',
        imageAlt:
          'Screenshot of the LIMS Sample Management interface showing the 9x9 freezer cryobox map (BOX-PLS-001) and selected aliquot tube details (S-26-0001-A1) with status, remaining volume, and freeze-thaw count',
        caption:
          'Cryobox storage map (9×9 grid) and aliquot inspection view using synthetic sample data. Switch to Interactive preview to test registration, check-out, and role views directly.',
        displayUrl: 'mnawawii.github.io/lims-simulation',
        interactiveUrl: 'https://mnawawii.github.io/lims-simulation/',
        iframeTitle: 'Interactive LIMS Sample Management Simulation'
      },
      problem:
        'Tracking aliquoted biological specimens across freezer boxes, remaining volumes, freeze-thaw cycles, and role-restricted patient identifiers is error-prone when handled across disconnected spreadsheets.',
      approach:
        'Built a zero-dependency static LIMS prototype featuring automated 9×9 cryobox slot assignment, tube check-out and return with volume and freeze-thaw logging, live search, audit trails, and role-based views (Lab Officer vs. Researcher with masked identifiers) using synthetic client-side data.',
      result:
        'Published an interactive browser demo on GitHub Pages demonstrating traceable sample registration, storage mapping, and inventory auditing without exposing real clinical records.',
      tools: ['LIMS', 'HTML5', 'CSS3', 'JavaScript', 'localStorage', 'GitHub Pages'],
      demoUrl: 'https://mnawawii.github.io/lims-simulation/',
      repoUrl: 'https://github.com/mnawawii/lims-simulation'
    },
    {
      id: 'tngs-batch-rmarkdown-pipeline',
      title: 'TB Targeted NGS Batch Analysis & Resistance Grading Pipeline',
      isSample: false,
      problem:
        'Consolidating Deeplex Myc-TB outputs, Illumina MiSeq i100 Plus run summaries, and laboratory spreadsheets manually across targeted NGS batches is time-consuming and prone to transcription inconsistencies.',
      approach:
        'Built an automated R Markdown pipeline that ingests Deeplex reports, sequencing summaries, and structured Excel sheets, then maps detected variants to drug-resistance grades following the WHO mutation catalogue (2nd edition).',
      result:
        'Delivered repeatable, SOP-traceable batch reports supporting targeted NGS analysis across 24+ processed samples without exposing patient-identifying information.',
      tools: ['R Markdown', 'R', 'Deeplex Myc-TB', 'Illumina MiSeq i100 Plus', 'WHO Catalogue v2'],
      demoUrl: 'TODO',
      repoUrl: 'TODO'
    },
    {
      id: 'stingless-bee-dna-barcoding',
      title: 'Stingless Bee Food Plant DNA Barcoding (Undergraduate Thesis)',
      isSample: false,
      problem:
        'Identifying floral food sources of the stingless bee (Tetragonula laeviceps Smith, 1857) in Sumedang Regency, West Java requires reliable molecular taxonomy beyond morphological inspection alone.',
      approach:
        'Applied dual-locus plant DNA barcoding targeting ITS2 and trnH-psbA markers, combining wet-lab DNA extraction, PCR, and Sanger sequencing with sequence editing, alignment, and taxonomic verification.',
      result:
        'Completed B.Sc. thesis at Universitas Padjadjaran establishing molecular barcode identifications of local T. laeviceps food plant taxa.',
      tools: ['ITS2', 'trnH-psbA', 'Sanger Sequencing', 'MEGA12', 'BioEdit', 'BLAST'],
      demoUrl: 'TODO',
      repoUrl: 'TODO'
    },
    {
      id: 'kobi-darwin-core-curation',
      title: 'Biodiversity Occurrence Curation in Darwin Core (KOBI)',
      isSample: false,
      problem:
        'Multi-source Indonesian biodiversity records frequently contain inconsistent taxonomic nomenclature and non-standard spreadsheet schemas, hindering downstream aggregation and reuse.',
      approach:
        'Audited species names against authoritative taxonomic references and mapped heterogeneous occurrence attributes into standardized Darwin Core fields.',
      result:
        'Validated taxonomy and standardized thousands of species records for Konsorsium Biologi Indonesia (KOBI) into interoperable Darwin Core tables.',
      tools: ['Darwin Core', 'Taxonomy Validation', 'Excel', 'QGIS'],
      demoUrl: 'TODO',
      repoUrl: 'TODO'
    }
  ]
};
