export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'sample' | 'qc' | 'pipeline' | 'validate' | 'report';
}

export interface ProcessSectionData {
  heading: string;
  steps: ProcessStep[];
}

export const processSection: ProcessSectionData = {
  heading: 'My Process',
  steps: [
    {
      number: '01',
      title: 'Wet Lab & NGS',
      description: 'Extract DNA and run Illumina WGS or targeted NGS under BSL2+ SOPs.',
      icon: 'sample'
    },
    {
      number: '02',
      title: 'Quality Gate',
      description: 'Screen read quality, genome breadth, and contamination before analysis.',
      icon: 'qc'
    },
    {
      number: '03',
      title: 'Bioinformatics',
      description: 'Call variants and predict TB drug resistance via Nextflow & WHO v3.',
      icon: 'pipeline'
    },
    {
      number: '04',
      title: 'Validate',
      description: 'Verify calls with synthetic controls, pDST checks, and nf-test CI.',
      icon: 'validate'
    },
    {
      number: '05',
      title: 'Report & Track',
      description: 'Deliver clean batch reports linked back to traceable LIMS records.',
      icon: 'report'
    }
  ]
};
