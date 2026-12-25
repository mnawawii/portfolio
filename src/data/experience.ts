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
  subheading: 'Molecular laboratory, diagnostic development, and data curation roles.',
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
        'Conducting tuberculosis-focused molecular diagnostics, whole genome sequencing, targeted NGS, and automated batch reporting under BSL2+ and SOP standards.',
      highlights: [
        'Processed ~42 samples for whole genome sequencing (library preparation, library QC, sequencing run) on the Illumina MiSeq i100 Plus with ~95% success.',
        'Processed 24+ samples for targeted NGS using Deeplex Myc-TB on the Illumina MiSeq i100 Plus with a 98% success rate.',
        'Extracted DNA from 50+ samples using QIAamp DNA Mini Kit (QIAGEN) and an InstaGene–BioSpec protocol with AMPure XP bead purification.',
        'Performed weekly NALC-NaOH sputum decontamination and Xpert MTB/RIF testing (2–7 samples/week) for M. tuberculosis and rifampicin resistance detection.',
        'Developed an R Markdown pipeline for tNGS batch analysis integrating Deeplex reports, sequencing summaries, and Excel data with drug-resistance grading based on the WHO mutation catalogue (2nd edition).',
        'Maintained SOP-compliant laboratory documentation to ensure full result traceability.'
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
        'Supported real-time PCR IVD assay development, clinical NGS workflows, and Sanger sequencing validation under GLP protocols.',
      highlights: [
        'Developed and optimized real-time PCR IVD kits, including primer/probe design, reagent formulation, singleplex and multiplex mastermix preparation, and batch QC.',
        'Performed NGS workflows from library preparation to bioinformatics analysis on clinical samples from genetic disease cases.',
        'Executed Sanger sequencing on an Applied Biosystems platform (BigDye and BrilliantDye chemistry) and analyzed traces using MEGA12, BioEdit, Python, and Bash.',
        'Validated DNA extraction procedures and tested assay performance with synthetic DNA standards and clinical specimens under GLP and chain-of-custody protocols.'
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
        'Guided undergraduate practical sessions and evaluated laboratory coursework across molecular and taxonomic modules.',
      highlights: [
        'Demonstrated DNA isolation, PCR, gel electrophoresis, and cytogenetics modules to 35+ undergraduate students.',
        'Reviewed and provided feedback on 100+ student laboratory reports.'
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
        'Curated and harmonized biodiversity occurrence records to interoperable international data standards.',
      highlights: [
        'Validated taxonomic names and standardized thousands of species occurrence records into the Darwin Core format.'
      ]
    }
  ]
};
