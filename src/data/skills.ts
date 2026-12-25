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
  subheading: 'Wet-lab, sequencing, bioinformatics, and quality competencies grouped by domain.',
  categories: [
    {
      id: 'molecular',
      name: 'Molecular Biology',
      description: 'Assay design, nucleic acid workflows, and sequencing methods.',
      items: [
        'qPCR & primer/probe design',
        'RT-PCR',
        'DNA/RNA extraction',
        'PCR',
        'Gel electrophoresis',
        'Whole Genome Sequencing (WGS)',
        'Targeted NGS',
        'Sanger sequencing',
        'IVD kit development & validation',
        'Aseptic technique',
        'ELISA & chemiluminescence (familiar)'
      ]
    },
    {
      id: 'instruments-assays',
      name: 'Instruments & Assays',
      description: 'Sequencing platforms and clinical diagnostic assays.',
      items: [
        'Illumina MiSeq i100 Plus',
        'Illumina MiSeq / NextSeq',
        'Applied Biosystems (Sanger)',
        'Xpert MTB/RIF',
        'Deeplex Myc-TB'
      ]
    },
    {
      id: 'bioinformatics',
      name: 'Bioinformatics',
      description: 'Read QC, variant calling, TB profiling, and DNA barcoding.',
      items: [
        'TB-Profiler',
        'BWA',
        'GATK4',
        'samtools',
        'FastQC',
        'MultiQC',
        'fastp',
        'Nextflow',
        'MEGA12',
        'BioEdit',
        'BLAST',
        'Plant DNA barcoding'
      ]
    },
    {
      id: 'programming-data',
      name: 'Programming & Data',
      description: 'Scripting, reproducible reporting, curation, and web engineering.',
      items: [
        'R / R Markdown',
        'Python',
        'Bash / Linux',
        'conda / mamba',
        'Darwin Core curation',
        'Excel (advanced)',
        'QGIS',
        'Web development'
      ]
    },
    {
      id: 'quality-safety',
      name: 'Quality & Biosafety',
      description: 'Regulated clinical handling and traceable documentation.',
      items: [
        'BSL2+ practice',
        'Biosafety cabinet',
        'GCLP',
        'GLP & SOP compliance',
        'Clinical blood & sputum handling'
      ]
    }
  ]
};
