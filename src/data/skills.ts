export interface SkillTile {
  id: string;
  label: string;
  icon: 'nextflow' | 'python' | 'r' | 'ngs' | 'tb' | 'docker' | 'qpcr' | 'git';
}

export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export interface SkillsSectionData {
  heading: string;
  featuredTiles: SkillTile[];
  categories: SkillCategory[];
}

export const skillsSection: SkillsSectionData = {
  heading: 'Skills & Technologies',
  featuredTiles: [
    { id: 'nextflow', label: 'Nextflow', icon: 'nextflow' },
    { id: 'python', label: 'Python', icon: 'python' },
    { id: 'r-markdown', label: 'R / Rmd', icon: 'r' },
    { id: 'illumina-ngs', label: 'Illumina NGS', icon: 'ngs' },
    { id: 'tb-profiler', label: 'TB-Profiler', icon: 'tb' },
    { id: 'docker', label: 'Docker', icon: 'docker' },
    { id: 'qpcr-ivd', label: 'qPCR & IVD', icon: 'qpcr' },
    { id: 'linux-git', label: 'Linux & Git', icon: 'git' }
  ],
  categories: [
    {
      id: 'molecular',
      name: 'Molecular Biology',
      items: [
        'qPCR / RT-PCR & primer/probe design',
        'PCR & gel electrophoresis',
        'DNA/RNA extraction',
        'Whole Genome Sequencing (WGS)',
        'Targeted NGS',
        'Sanger sequencing',
        'IVD kit development & validation',
        'ELISA & chemiluminescence (familiar)'
      ]
    },
    {
      id: 'instruments-assays',
      name: 'Instruments & Assays',
      items: [
        'Illumina MiSeq i100 Plus / NextSeq',
        'Applied Biosystems (Sanger)',
        'Xpert MTB/RIF',
        'Deeplex Myc-TB'
      ]
    },
    {
      id: 'bioinformatics',
      name: 'Bioinformatics',
      items: [
        'TB-Profiler',
        'Nextflow',
        'BWA',
        'BCFtools',
        'GATK4',
        'samtools',
        'FastQC',
        'fastp',
        'MultiQC',
        'MEGA12',
        'BioEdit',
        'BLAST'
      ]
    },
    {
      id: 'programming-data',
      name: 'Programming & Data',
      items: [
        'R / R Markdown',
        'Python',
        'Bash / Linux',
        'Docker',
        'conda / mamba',
        'Darwin Core curation',
        'QGIS'
      ]
    },
    {
      id: 'quality-safety',
      name: 'Quality & Biosafety',
      items: [
        'BSL2+ practice',
        'GCLP',
        'GLP & SOP compliance',
        'Clinical blood & sputum handling'
      ]
    }
  ]
};
