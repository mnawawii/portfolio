export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  division?: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export interface ExperienceSectionData {
  heading: string;
  subheading: string;
  currentBadge: string;
  items: ExperienceItem[];
}

export const experienceSection: ExperienceSectionData = {
  heading: 'Experience',
  subheading: '',
  currentBadge: 'Current',
  items: [
    {
      id: 'rc3id-unpad',
      role: 'Biomolecular Analyst',
      organization:
        'Research Center for Care and Control of Infectious Disease (RC3ID), Universitas Padjadjaran',
      location: 'Bandung, Indonesia',
      period: 'July 2026 – Present',
      current: true,
      summary:
        'I run tuberculosis molecular testing, whole-genome and targeted sequencing, and batch reporting under BSL2+ and SOP standards.',
      highlights: [
        'Processed ~42 samples for whole-genome sequencing (library prep, library QC, and sequencing runs) on the Illumina MiSeq i100 Plus with ~95% success.',
        'Processed 24+ samples for targeted NGS using Deeplex Myc-TB on the Illumina MiSeq i100 Plus with a 98% success rate.',
        'Extracted DNA from 50+ samples using the QIAamp DNA Mini Kit (QIAGEN) and an InstaGene–BioSpec protocol with AMPure XP bead cleanup.',
        'Run weekly NALC-NaOH sputum decontamination and Xpert MTB/RIF testing (2–7 samples/week) for M. tuberculosis and rifampicin resistance detection.',
        'Built an R Markdown pipeline for targeted NGS batch analysis combining Deeplex reports, sequencing summaries, and Excel sheets, with drug-resistance grading based on the WHO mutation catalogue (2nd edition).',
        'Keep SOP-compliant lab records so results remain traceable.'
      ]
    },
    {
      id: 'kalbe-ivd-intern',
      role: 'Research Intern',
      division: 'In-Vitro Diagnostic (IVD) Division',
      organization: 'Stem Cell and Cancer Institute, PT Kalbe Farma Tbk.',
      location: 'Jakarta, Indonesia',
      period: 'February 2026 – June 2026',
      current: false,
      summary:
        'I worked on real-time PCR IVD kit development, clinical NGS workflows, and Sanger sequencing under GLP protocols.',
      highlights: [
        'Helped develop and optimize real-time PCR IVD kits, including primer/probe design, reagent formulation, singleplex and multiplex mastermix prep, and batch QC.',
        'Ran NGS workflows from library preparation through bioinformatics analysis on clinical samples from genetic disease cases.',
        'Ran Sanger sequencing on an Applied Biosystems platform (BigDye and BrilliantDye chemistry) and analyzed traces with MEGA12, BioEdit, Python, and Bash.',
        'Validated DNA extraction procedures and tested assay performance with synthetic DNA standards and clinical samples under GLP and chain-of-custody protocols.'
      ]
    },
    {
      id: 'unpad-lab-assistant',
      role: 'Laboratory Assistant',
      division: 'Cell and Molecular Biology; Animal Taxonomy',
      organization: 'Universitas Padjadjaran',
      location: 'Sumedang, Indonesia',
      period: 'September 2024 – April 2025',
      current: false,
      summary:
        'I taught lab modules and graded coursework for undergraduate biology classes.',
      highlights: [
        'Demonstrated DNA isolation, PCR, gel electrophoresis, and cytogenetics practicals to 35+ undergraduate students.',
        'Reviewed and gave feedback on 100+ student lab reports.'
      ]
    },
    {
      id: 'kobi-data-curator',
      role: 'Biodiversity Data Curator',
      organization: 'Konsorsium Biologi Indonesia (KOBI)',
      location: 'Indonesia',
      period: 'February 2024 – June 2024',
      current: false,
      summary:
        'I checked species taxonomy and standardized biodiversity occurrence records into Darwin Core tables.',
      highlights: [
        'Verified taxonomic names and formatted thousands of species occurrence records into the Darwin Core standard.'
      ]
    }
  ]
};
