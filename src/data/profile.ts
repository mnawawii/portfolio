export interface NavItem {
  id: string;
  label: string;
  href: string;
  requiresPublications?: boolean;
}

export interface AboutTrait {
  id: string;
  label: string;
  icon: 'bulb' | 'target' | 'code' | 'book' | 'team' | 'dna';
}

export interface Education {
  label: string;
  degree: string;
  institution: string;
  period: string;
  honors: string;
  thesisLabel: string;
  thesis: string;
}

export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  shortName: string;
  role: string;
  heroSubtitle: string;
  specialty: string;
  institution: string;
  roleSince: string;
  location: string;
  tagline: string;
  photo: {
    src: string;
    alt: string;
  };
  aboutHeading: string;
  aboutSummary: string;
  aboutParagraphs: string[];
  aboutTraits: AboutTrait[];
  education: Education;
  certificationsLabel: string;
  certifications: string[];
  languagesLabel: string;
  languages: string;
  leadershipLabel: string;
  leadership: string;
  locationLabel: string;
  currentRoleLabel: string;
  links: {
    github: string;
    linkedin: string;
    cv: string;
    email: string;
    orcid: string;
  };
  seo: {
    title: string;
    description: string;
    ogImage: string;
    ogImageAlt: string;
    locale: string;
    author: string;
  };
  ui: {
    skipToContent: string;
    brandAriaLabel: string;
    navAriaLabel: string;
    mobileMenuOpenLabel: string;
    mobileMenuCloseLabel: string;
    themeToggleLabel: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    githubButtonLabel: string;
    linkedinButtonLabel: string;
    cvButtonLabel: string;
    emailButtonLabel: string;
    orcidButtonLabel: string;
    externalLinkHint: string;
    contactHeading: string;
    contactIntro: string;
    contactAvailabilityNote: string;
    backToTopLabel: string;
    footerNote: string;
  };
  navigation: NavItem[];
}

export const profile: ProfileData = {
  name: 'Muhamad Nawawi',
  firstName: 'Muhamad',
  lastName: 'Nawawi',
  monogram: 'MN',
  shortName: 'Muhamad Nawawi',
  role: 'Biomolecular Analyst',
  heroSubtitle: 'Biomolecular Analyst & TB Bioinformatics',
  specialty: 'Molecular Biology, NGS & TB Bioinformatics',
  institution: 'RC3ID, Universitas Padjadjaran',
  roleSince: 'July 2026 – Present',
  location: 'Bandung, Indonesia',
  tagline:
    'I bridge the BSL2+ wet lab and the command line—running Illumina WGS and targeted TB sequencing at RC3ID, Universitas Padjadjaran, and building reproducible Nextflow, Python, and R pipelines.',
  photo: {
    src: 'images/profile.jpg',
    alt: 'Portrait of Muhamad Nawawi, Biomolecular Analyst'
  },
  aboutHeading: 'About Me',
  aboutSummary:
    'Passionate about bridging clinical molecular diagnostics with clean, reproducible bioinformatics. From sputum DNA extraction and Illumina MiSeq i100 Plus runs to containerized Nextflow pipelines and R Markdown batch reports, I turn complex genomic data into reliable insights.',
  aboutParagraphs: [
    'My day-to-day work splits between the BSL2+ lab and the command line. I handle sputum decontamination, DNA extraction, Xpert MTB/RIF testing, and whole-genome and targeted sequencing on the Illumina MiSeq i100 Plus, then check run quality and process batch outputs in Linux, Python, and R.',
    'Before this role, I interned in the IVD Division at the Stem Cell and Cancer Institute (PT Kalbe Farma Tbk.), helping develop real-time PCR diagnostic kits and running Sanger and clinical NGS workflows. Outside infectious disease work, I used plant DNA barcoding for my undergraduate thesis and cleaned biodiversity occurrence records in Darwin Core for KOBI.'
  ],
  aboutTraits: [
    { id: 'solver', label: 'Problem Solver', icon: 'bulb' },
    { id: 'detail', label: 'GCLP & SOP Oriented', icon: 'target' },
    { id: 'code', label: 'Reproducible Pipelines', icon: 'code' },
    { id: 'learning', label: 'Always Learning', icon: 'book' },
    { id: 'team', label: 'Cross-Disciplinary', icon: 'team' },
    { id: 'curious', label: 'Wet & Dry Lab Bridge', icon: 'dna' }
  ],
  education: {
    label: 'Education',
    degree: 'B.Sc. in Biology (Molecular Biology)',
    institution: 'Universitas Padjadjaran',
    period: 'January 2021 – June 2025',
    honors: 'GPA 3.64/4.00, Cum Laude · Baznas Research Scholarship recipient',
    thesisLabel: 'Undergraduate Thesis',
    thesis:
      'Identification of Stingless Bee Food Plants (Tetragonula laeviceps Smith, 1857) through ITS2 and trnH-psbA DNA Barcoding Analysis in Sumedang Regency, West Java'
  },
  certificationsLabel: 'Certifications',
  certifications: [
    'Good Clinical Laboratory Practice (GCLP), Global Health Training Centre',
    'UI GreenMetric Online Course on Sustainability, Indonesia (2024)'
  ],
  languagesLabel: 'Languages',
  languages:
    'Indonesian (native) · English (professional working proficiency, TOEFL 550)',
  leadershipLabel: 'Leadership',
  leadership:
    'Chairman, Biology Student Association (Himbio), Universitas Padjadjaran (2023–2024), leading an organization of 90+ members.',
  locationLabel: 'Location',
  currentRoleLabel: 'Current Position',
  links: {
    github: 'https://github.com/mnawawii',
    linkedin: 'https://linkedin.com/in/muhamad-nawawi',
    cv: 'cv.pdf',
    email: 'contact.nawawi@gmail.com',
    orcid: 'TODO'
  },
  seo: {
    title: 'Muhamad Nawawi — Biomolecular Analyst & Bioinformatics Portfolio',
    description:
      'Portfolio of Muhamad Nawawi, Biomolecular Analyst at RC3ID, Universitas Padjadjaran. Experience in Illumina WGS and targeted NGS, TB bioinformatics, qPCR IVD assay development, Sanger sequencing, and Darwin Core curation.',
    ogImage: 'og-card.svg',
    ogImageAlt: 'Muhamad Nawawi — Biomolecular Analyst and Bioinformatics Portfolio',
    locale: 'en_US',
    author: 'Muhamad Nawawi'
  },
  ui: {
    skipToContent: 'Skip to main content',
    brandAriaLabel: 'Muhamad Nawawi — Home',
    navAriaLabel: 'Primary navigation',
    mobileMenuOpenLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    themeToggleLabel: 'Toggle color theme',
    themeDarkLabel: 'Dark',
    themeLightLabel: 'Light',
    githubButtonLabel: 'GitHub',
    linkedinButtonLabel: 'LinkedIn',
    cvButtonLabel: 'Download CV',
    emailButtonLabel: 'Email',
    orcidButtonLabel: 'ORCID',
    externalLinkHint: '(opens in a new tab)',
    contactHeading: 'Contact',
    contactIntro:
      'If you are hiring or looking to collaborate on molecular biology, sequencing, or TB bioinformatics work, feel free to send me an email.',
    contactAvailabilityNote: 'Bandung, Indonesia · contact.nawawi@gmail.com',
    backToTopLabel: 'Back to top',
    footerNote: ''
  },
  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Work', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ]
};
