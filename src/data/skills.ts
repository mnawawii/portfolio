export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  items: string[];
}

export interface SkillsSectionData {
  heading: string;
  subheading: string;
  categories: SkillCategory[];
}

export const skillsSection: SkillsSectionData = {
  heading: 'Skills',
  subheading: 'Core competencies grouped by domain.',
  categories: [
    {
      id: 'sequencing',
      name: 'Sequencing',
      description: 'High-throughput and capillary sequencing platforms.',
      items: ['Illumina MiSeq/NextSeq', 'Sanger sequencing']
    },
    {
      id: 'molecular',
      name: 'Molecular Biology',
      description: 'Assay design and diagnostic kit validation.',
      items: ['qPCR primer/probe design', 'IVD kit development and validation']
    },
    {
      id: 'laboratory',
      name: 'Laboratory & Quality',
      description: 'Clinical sample handling and regulated lab practices.',
      items: [
        'Aseptic technique',
        'Biosafety cabinet',
        'Clinical blood sample handling',
        'GLP/SOP documentation'
      ]
    },
    {
      id: 'other',
      name: 'Bioinformatics & Web',
      description: 'Biodiversity curation, barcoding, and web engineering.',
      items: [
        'Plant DNA barcoding',
        'Biodiversity data curation (Darwin Core)',
        'Freelance web development'
      ]
    }
  ]
};
