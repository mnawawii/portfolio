export interface NavItem {
  id: string;
  label: string;
  href: string;
  requiresPublications?: boolean;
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
  shortName: string;
  role: string;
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
  aboutParagraphs: string[];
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
  shortName: 'Muhamad Nawawi',
  role: 'Biomolecular Analyst',
  specialty: 'Molecular Biology, NGS & TB Bioinformatics',
  institution: 'RC3ID, Universitas Padjadjaran',
  roleSince: 'July 2026 – Present',
  location: 'Bandung, Indonesia',
  tagline:
    'Biology graduate (Cum Laude) bridging BSL2+ molecular testing, Illumina whole-genome and targeted sequencing, and reproducible bioinformatics analysis in Linux, Python, and R.',
  photo: {
    src: 'images/profile.jpg',
    alt: 'Portrait of Muhamad Nawawi, Biomolecular Analyst'
  },
  aboutHeading: 'About',
  aboutParagraphs: [
    'I am a Biomolecular Analyst at the Research Center for Care and Control of Infectious Disease (RC3ID), Universitas Padjadjaran, in Bandung, Indonesia. My daily work focuses on tuberculosis molecular testing, whole genome sequencing, and targeted NGS on the Illumina MiSeq i100 Plus, combining BSL2+ wet-lab execution with sequencing data analysis in Linux, Python, and R.',
    'Previously, I completed a research internship in the In-Vitro Diagnostic (IVD) Division at the Stem Cell and Cancer Institute (PT Kalbe Farma Tbk.), where I developed and optimized real-time PCR IVD kits and performed clinical NGS and Sanger sequencing workflows. I graduated Cum Laude in Biology (Molecular Biology) from Universitas Padjadjaran and also contribute to plant DNA barcoding, Darwin Core biodiversity curation, and scientific web development.'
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
    // Replace 'TODO' with your ORCID profile URL (e.g. 'https://orcid.org/0000-0000-0000-0000')
    orcid: 'TODO'
  },
  seo: {
    title: 'Muhamad Nawawi — Biomolecular Analyst & Bioinformatics Portfolio',
    description:
      'Portfolio of Muhamad Nawawi, Biomolecular Analyst at RC3ID, Universitas Padjadjaran. Experience in Illumina WGS/tNGS, TB bioinformatics, qPCR IVD assay development, Sanger sequencing, and Darwin Core curation.',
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
    cvButtonLabel: 'CV (PDF)',
    emailButtonLabel: 'Email',
    orcidButtonLabel: 'ORCID',
    externalLinkHint: '(opens in a new tab)',
    contactHeading: 'Contact',
    contactIntro:
      'Open to connecting with recruiters, principal investigators, and research collaborators across molecular biology, sequencing, and bioinformatics.',
    contactAvailabilityNote: 'Based in Bandung, Indonesia · contact.nawawi@gmail.com',
    backToTopLabel: 'Back to top',
    footerNote: 'Built with Astro and Tailwind CSS.'
  },
  navigation: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    {
      id: 'publications',
      label: 'Publications',
      href: '#publications',
      requiresPublications: true
    },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ]
};
