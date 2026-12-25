export interface ProjectItem {
  id: string;
  title: string;
  isSample: boolean;
  problem: string;
  approach: string;
  result: string;
  tools: string[];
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
    repoLink: string;
  };
  items: ProjectItem[];
}

export const projectsSection: ProjectsSectionData = {
  heading: 'Projects',
  subheading:
    'Selected bioinformatics and molecular data workflows presented in a Problem, Approach, and Result structure.',
  sampleBadge: 'SAMPLE',
  sampleDisclaimer:
    'Some cards below are sample placeholders illustrating the project layout.',
  labels: {
    problem: 'Problem',
    approach: 'Approach',
    result: 'Result',
    tools: 'Tools',
    repoLink: 'View repository'
  },
  items: [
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
      repoUrl: 'TODO'
    }
  ]
};
