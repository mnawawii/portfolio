export interface ProjectItem {
  id: string;
  title: string;
  isSample: boolean;
  problem: string;
  approach: string;
  result: string;
  tools: string[];
  /** Replace 'TODO' with a public repository URL when ready. */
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
    repoLink: string;
  };
  items: ProjectItem[];
}

export const projectsSection: ProjectsSectionData = {
  heading: 'Projects',
  subheading:
    'Structured case studies following a Problem, Approach, and Result format.',
  sampleBadge: 'SAMPLE',
  sampleDisclaimer:
    'The cards below are sample placeholders illustrating the project layout. Real project details and public repositories will replace them once documented.',
  labels: {
    problem: 'Problem',
    approach: 'Approach',
    result: 'Result',
    tools: 'Tools',
    repoLink: 'View repository'
  },
  items: [
    {
      id: 'sample-qpcr-assay-qc',
      title: 'qPCR Primer & Probe Screening Checklist',
      isSample: true,
      problem:
        'TODO: Document a concrete primer/probe design bottleneck, such as checking melting temperature balance, dimer risk, and target specificity across candidate regions before wet-lab ordering.',
      approach:
        'TODO: Describe the reproducible screening workflow combining sequence alignment, thermodynamic parameter checks, and structured SOP summary tables.',
      result:
        'TODO: Summarize the verifiable outcome (for example, standardized design review checklists and reduced manual verification steps without exposing unpublished assay data).',
      tools: ['qPCR Design', 'Sanger QC', 'GLP/SOP'],
      repoUrl: 'TODO'
    },
    {
      id: 'sample-dna-barcoding-dwc',
      title: 'Plant DNA Barcoding & Darwin Core Curation',
      isSample: true,
      problem:
        'TODO: Describe a biodiversity metadata challenge where Sanger barcode traces and voucher records use inconsistent taxonomic or collection fields across spreadsheets.',
      approach:
        'TODO: Outline the sequence quality trimming, consensus review, and metadata normalization pipeline mapping fields to the Darwin Core standard.',
      result:
        'TODO: Report the clean curated schema and validation checks ready for repository submission or public biodiversity catalogs.',
      tools: ['Plant DNA Barcoding', 'Sanger Sequencing', 'Darwin Core'],
      repoUrl: 'TODO'
    },
    {
      id: 'sample-sequencing-qc-report',
      title: 'Sequencing Run QC Summary Template',
      isSample: true,
      problem:
        'TODO: Describe the need for a concise, standardized quality summary across Illumina MiSeq/NextSeq runs to support routine laboratory review.',
      approach:
        'TODO: Detail the lightweight parsing and reporting workflow that aggregates non-sensitive run-level metrics into an auditable static report.',
      result:
        'TODO: Present the resulting reproducible QC summary format designed for clear handoff between wet-lab and bioinformatics review.',
      tools: ['Illumina MiSeq/NextSeq', 'Static Web', 'GLP/SOP'],
      repoUrl: 'TODO'
    }
  ]
};
