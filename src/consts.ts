export const SITE_TITLE = 'Sherif Hoti';
export const SITE_DESCRIPTION =
  'Full stack software engineer in Prishtina, Kosovo and Toptal member, most recently at AIOS, the YC-backed company behind Fella Health and Bolt Pharmacy.';
export const SITE_URL = 'https://sheriff-hoti.github.io';

export const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Sheriff-Hoti' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sherif-hoti-92479b25a/' },
];

export const CV_PDF = '/Sherif-Hoti-CV.pdf';

// Link preview image (1200x630): the background-free photo plus name, made with ImageMagick.
export const OG_IMAGE = '/og.jpg';

// Structured data (JSON-LD) describing the person this site is about.
// Google requires it to match what's visible on the page, so keep it in sync
// with src/pages/index.md.
export const PERSON = {
  '@type': 'Person',
  name: SITE_TITLE,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/portrait.webp`,
  jobTitle: 'Full Stack Software Engineer',
  description: SITE_DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Prishtina',
    addressCountry: 'XK',
  },
  knowsAbout: [
    'Full stack development',
    'TypeScript',
    'JavaScript',
    'Java',
    'React',
    'Next.js',
    'Node.js',
    'Express.js',
    'Spring Boot',
    'BullMQ',
    'GraphQL',
    'PostgreSQL',
    'SQLite',
    'Redis',
    'Amazon Web Services (AWS)',
    'Terraform',
    'GitHub Actions',
    'TeamCity',
    'Docker',
    'Jest',
    'Cypress',
    'Agentic AI',
    'Retrieval-augmented generation (RAG)',
    'Claude Code',
    'Codex',
    'C#',
    'Vue',
    'Solid',
  ],
  knowsLanguage: ['sq', 'en'],
  sameAs: LINKS.map(({ href }) => href),
};
