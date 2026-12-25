export interface NavItem {
  id: string;
  label: string;
  href: string;
  requiresPublications?: boolean;
}

export interface Education {
  degree: string;
  institution: string;
  honors: string;
  label: string;
}

export interface ProfileData {
  name: string;
  role: string;
  institution: string;
  roleSince: string;
  location: string;
  tagline: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  education: Education;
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
  name: 'Muhamad',
  role: 'Biomolecular Analyst',
  institution: 'RC3ID, Universitas Padjadjaran',
  roleSince: 'Since July 2026',
  location: 'Bandung, Indonesia',
  tagline:
    'Molecular biology graduate bridging wet-lab sequencing, qPCR assay workflows, and reproducible bioinformatics data curation.',
  aboutHeading: 'About',
  aboutParagraphs: [
    'I am a Biomolecular Analyst at RC3ID, Universitas Padjadjaran, based in Bandung, Indonesia. I graduated cum laude in Biology (Molecular Biology) from Universitas Padjadjaran and previously completed a research internship in the IVD Division at the Stem Cell and Cancer Institute, PT Kalbe Farma Tbk.',
    'My work spans sequencing platforms (Illumina MiSeq/NextSeq and Sanger sequencing), qPCR primer and probe design, IVD kit development and validation, and standardized laboratory operations under GLP/SOP documentation. Alongside wet-lab workflows, I work on plant DNA barcoding, Darwin Core biodiversity data curation, and web development for clear scientific communication.'
  ],
  education: {
    label: 'Education',
    degree: 'B.Sc. in Biology (Molecular Biology)',
    institution: 'Universitas Padjadjaran',
    honors: 'Cum laude'
  },
  locationLabel: 'Location',
  currentRoleLabel: 'Current Position',
  links: {
    github: 'https://github.com/mnawawii',
    linkedin: 'https://linkedin.com/in/muhamad-nawawi',
    // Replace 'TODO' with 'cv.pdf' after placing your CV file in public/cv.pdf
    cv: 'TODO',
    // Replace 'TODO' with your contact email address (e.g. 'name@example.com')
    email: 'TODO',
    // Replace 'TODO' with your ORCID profile URL (e.g. 'https://orcid.org/0000-0000-0000-0000')
    orcid: 'TODO'
  },
  seo: {
    title: 'Muhamad — Biomolecular Analyst & Bioinformatics Portfolio',
    description:
      'Portfolio of Muhamad, Biomolecular Analyst at RC3ID, Universitas Padjadjaran. Experience in Illumina and Sanger sequencing, qPCR assay design, IVD validation, plant DNA barcoding, and Darwin Core curation.',
    ogImage: 'og-card.svg',
    ogImageAlt: 'Muhamad — Biomolecular Analyst and Bioinformatics Portfolio',
    locale: 'en_US',
    author: 'Muhamad'
  },
  ui: {
    skipToContent: 'Skip to main content',
    brandAriaLabel: 'Muhamad — Home',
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
      'Open to connecting with recruiters, principal investigators, and research collaborators across molecular biology, sequencing, and bioinformatics.',
    contactAvailabilityNote: 'Based in Bandung, Indonesia.',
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
