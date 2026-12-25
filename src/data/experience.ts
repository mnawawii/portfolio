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
  subheading: 'Laboratory and molecular analysis roles.',
  currentBadge: 'Current',
  items: [
    {
      id: 'rc3id-unpad',
      role: 'Biomolecular Analyst',
      organization: 'RC3ID, Universitas Padjadjaran',
      location: 'Bandung, Indonesia',
      period: 'July 2026 – Present',
      current: true,
      summary:
        'Performing biomolecular analysis and sequencing-related laboratory work within RC3ID, Universitas Padjadjaran.',
      highlights: [
        'Sequencing workflows involving Illumina MiSeq/NextSeq and Sanger sequencing platforms.',
        'Clinical blood sample handling using aseptic technique and biosafety cabinet procedures.',
        'Routine adherence to GLP/SOP documentation standards.'
      ]
    },
    {
      id: 'kalbe-ivd-intern',
      role: 'Research Intern',
      organization: 'Stem Cell and Cancer Institute, PT Kalbe Farma Tbk',
      division: 'IVD Division',
      location: 'Indonesia',
      period: 'February 2026 – June 2026',
      current: false,
      summary:
        'Supported molecular assay development and validation activities in the In Vitro Diagnostics (IVD) Division.',
      highlights: [
        'Contributed to qPCR primer and probe design workflows.',
        'Assisted with IVD kit development and validation protocols.',
        'Maintained structured GLP/SOP laboratory documentation.'
      ]
    }
  ]
};
