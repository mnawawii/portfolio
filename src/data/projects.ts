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
    reportLink: string;
    demoLink: string;
    repoLink: string;
  };
  featured: FeaturedProjectItem[];
  other: CompactProjectItem[];
}

export const projectsSection: ProjectsSectionData = {
  heading: 'Projects',
  otherHeading: 'Other projects',
  labels: {
    tools: 'Tools',
    caseStudyLink: 'Read full case study',
    reportLink: 'Open HTML report',
    demoLink: 'Live demo',
    repoLink: 'GitHub repository'
  },
  featured: [
    {
      id: 'tb-drug-resistance-pipeline',
      title: 'Mycobacterium tuberculosis WGS Drug-Resistance Prediction & pDST Validation',
      subtitle: 'Nextflow DSL2 · BioContainers · CRyPTIC public cohort (n = 30)',
      paragraphs: [
        'I built a containerized Nextflow pipeline to predict M. tuberculosis drug resistance from whole-genome sequencing reads and compare the calls against phenotypic DST (pDST). It runs FastQC, fastp, TB-Profiler 7.0.1 (pinned WHO v3 catalogue, commit 618cf0ff), samtools coverage checks, and MultiQC across 30 public CRyPTIC Consortium isolates from 8 sites. This is a research project built on public data, not a clinical diagnostic tool.',
        'All 30 isolates finished cleanly. One isolate (ERR2184327) failed the genome coverage check (87.3% at ≥10×) due to GC-bias dropout and was excluded from validation. Across the remaining 29 isolates and 6 drugs, predictions matched pDST in 155/174 tests (89.1% overall; sensitivity: RIF 95.5%, INH 94.1%, EMB 87.5%, LEV 87.5%, MXF 85.7%, AMI 66.7%). All 19 discordant calls came from 6 isolates, pointing to suspected sample swaps, sub-threshold embB Q497R heteroresistance (9.2% allele frequency), and borderline gyrA MICs.'
      ],
      metrics: [
        { label: 'Public cohort', value: '30 isolates', note: '8 CRyPTIC sites' },
        { label: 'WGS QC gate', value: '29 / 30', note: '1 GC-bias dropout' },
        { label: 'Concordance', value: '89.1%', note: '155 / 174 drug tests' },
        { label: 'Discordant pairs', value: '19', note: 'Across 6 isolates' }
      ],
      figures: [
        {
          src: 'previews/tb-drug-resistance/performance_wilson_ci.svg',
          alt: 'Forest plot of sensitivity and specificity with 95 percent Wilson confidence intervals across six drugs',
          caption: 'Sensitivity and specificity with 95% Wilson CIs across 6 drugs (n = 29 QC-passing isolates).'
        },
        {
          src: 'previews/tb-drug-resistance/qc_coverage_depth.svg',
          alt: 'Scatter plot of genome median depth versus genome breadth at 10x depth highlighting ERR2184327 below the 95 percent cutoff',
          caption: 'WGS QC gate: 29/30 passed; ERR2184327 flagged at 87.29% breadth ≥10×.'
        }
      ],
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
      reportUrl: 'previews/tb-drug-resistance/tb_resistance_report.html',
      repoUrl: 'https://github.com/mnawawii/tb-drug-resistance-pipeline'
    },
    {
      id: 'nf-variant-calling',
      title: 'Paired-End Variant Calling Pipeline (nf-variant-calling)',
      subtitle: 'Nextflow DSL2 · Pinned BioContainers · Automated CI functional test',
      paragraphs: [
        'I wrote a Nextflow DSL2 pipeline for short-read paired-end variant calling so I could run the same workflow without unpinned tools or ad-hoc shell scripts. It reads a CSV samplesheet and runs FastQC, fastp, BWA-MEM with Samtools, BCFtools calling and filtering (QUAL ≥ 20, DP ≥ 5), and MultiQC inside version-pinned BioContainers.',
        'To test the workflow end-to-end in GitHub Actions without storing large FASTQ files, I added a small Python script (seed 42) that generates synthetic PE150 reads from a 50 kb reference with 5 planted homozygous SNPs. In CI runs, all 6,666 synthetic reads align cleanly and the pipeline recovers all 5 planted SNPs, outputting indexed VCF files and a MultiQC report.'
      ],
      pipelinePreview: {
        displayPath: 'mnawawii/nf-variant-calling · nextflow run main.nf -profile test,docker',
        multiqcPath: 'previews/nf-variant-calling/multiqc_report.html',
        iframeTitle: 'MultiQC report for nf-variant-calling synthetic test run',
        caption:
          'Switch between the workflow diagram, the MultiQC v1.35 report from the synthetic test run, and the filtered VCF table.',
        vcfCommand: 'bcftools view -H results/variants/sample1.filtered.vcf.gz',
        validationNote:
          'Functional test on synthetic data: 50 kb chr1 reference with 5 planted homozygous SNPs (all 5 recovered).',
        validationSummary:
          '20.0× synthetic PE150 reads (3,333 pairs, seed 42) · 6,666/6,666 reads mapped · run automatically in GitHub Actions CI.',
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
        'Docker',
        'BWA-MEM',
        'Samtools',
        'BCFtools',
        'FastQC',
        'fastp',
        'MultiQC',
        'GitHub Actions'
      ],
      repoUrl: 'https://github.com/mnawawii/nf-variant-calling'
    }
  ],
  other: [
    {
      id: 'lims-sample-simulation',
      title: 'Laboratory Sample Management LIMS (Browser Simulation)',
      description:
        'I built a static browser-based LIMS prototype to track 9×9 freezer cryobox slots, remaining tube volumes, and freeze-thaw cycles without juggling spreadsheets. It runs on synthetic client-side data with sample search, check-out and return logging, audit trails, and separate Lab Officer and Researcher views with masked IDs.',
      tools: ['HTML', 'CSS', 'JavaScript', 'localStorage', 'GitHub Pages'],
      demoUrl: 'https://mnawawii.github.io/lims-simulation/',
      repoUrl: 'https://github.com/mnawawii/lims-simulation'
    },
    {
      id: 'tngs-batch-rmarkdown-pipeline',
      title: 'TB Targeted NGS Batch Reporting (RC3ID)',
      description:
        'At RC3ID, I wrote an R Markdown workflow that combines Deeplex Myc-TB outputs, Illumina MiSeq i100 Plus run summaries, and lab spreadsheets into one batch report. It maps detected variants to resistance grades using the WHO mutation catalogue (2nd edition) and has supported 24+ processed samples without exposing patient-identifying data.',
      tools: ['R Markdown', 'R', 'Deeplex Myc-TB', 'Illumina MiSeq i100 Plus', 'WHO Catalogue v2']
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
