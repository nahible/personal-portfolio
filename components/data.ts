export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  meta: string[];
  stack: string[];
  visual: 'shop' | 'cloud' | 'data' | 'coda';
  result: string;
  live?: string;
};

export const projects: Project[] = [
  {
    number: '01',
    slug: 'american-drm',
    title: 'American Drm',
    category: 'Full-stack commerce',
    description: 'A responsive e-commerce experience for an independent fashion brand, connecting discovery, authentication, inventory, cart, and persistent orders.',
    meta: ['Client / Fashion brand', 'Role / Full-stack developer', '2026'],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel'],
    visual: 'shop',
    result: 'An end-to-end shopping flow, from product discovery to stored order.',
  },
  {
    number: '02',
    slug: 'smart-gallery',
    title: 'SmartGallery',
    category: 'Cloud systems',
    description: 'A serverless image-management product developed with the FSU AWS Club, including a reusable notification system and clear upload progress states.',
    meta: ['FSU AWS Club', 'Role / Software developer', '2026'],
    stack: ['React', 'AWS Lambda', 'S3', 'Cognito', 'API Gateway', 'DynamoDB', 'Rekognition'],
    visual: 'cloud',
    result: 'A calmer upload workflow with global toasts and visible progress.',
  },
  {
    number: '03',
    slug: 'airbnb-model',
    title: 'Airbnb Superhost Prediction',
    category: 'Machine learning',
    description: 'A Scikit-Learn classification pipeline that predicts Superhost status from operational and host-related metrics, with feature analysis and model evaluation.',
    meta: ['Predictive model', 'Method / Classification', '2026'],
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Jupyter'],
    visual: 'data',
    result: '0.804 ROC-AUC with an interpretable top-ten feature set.',
  },
  {
    number: '04',
    slug: 'coda',
    title: 'Coda',
    category: 'AI productivity',
    description: 'A focused student workspace combining assignment tracking, AI summaries and questions, calendar imports, and music playback in one product.',
    meta: ['Student platform', 'Focus / AI + integrations', '2026'],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Supabase', 'Gemini', 'Spotify API'],
    visual: 'coda',
    result: 'Six disconnected study tools brought into one focused workspace.',
    live: 'https://devpost.com/software/coda-sb27ao',
  },
];

export const experiences = [
  {
    date: 'JUL 2026',
    org: 'American Drm',
    role: 'Freelance Full-Stack Developer',
    focus: 'E-commerce / React / Supabase',
    detail: 'Designed and developed the brand’s responsive commerce experience across browsing, authentication, inventory, cart, and order flows.',
  },
  {
    date: 'JAN 2026 — PRESENT',
    org: 'FSU AWS Club / SmartGallery',
    role: 'Software Developer',
    focus: 'React / AWS / Serverless',
    detail: 'Contributed to SmartGallery and built a reusable toast-notification system with upload loading states and progress feedback.',
  },
  {
    date: 'JAN 2026 — PRESENT',
    org: 'Computational Neuroscience Society',
    role: 'Research Certification Recipient',
    focus: 'Spiking networks / Brian2',
    detail: 'Modeled synaptic response behavior from published Drosophila neuroscience research using Python and Brian2.',
  },
  {
    date: 'MAR 2026 — PRESENT',
    org: 'Break Through Tech AI',
    role: 'AI Fellow',
    focus: 'ML / Neural networks / LLMs / RAG',
    detail: 'Selected for Cornell-authored technical training leading into a company-sponsored AI project.',
  },
];

export const skillGroups = [
  ['LANGUAGES', 'C++ / Python / JavaScript / TypeScript / Java / SQL'],
  ['FRAMEWORKS', 'React / Next.js / Express / Tailwind CSS / Node.js'],
  ['CLOUD', 'AWS Lambda / S3 / API Gateway / Cognito / DynamoDB / Supabase / Vercel'],
  ['AI + DATA', 'Scikit-Learn / Pandas / NumPy / Jupyter / Brian2'],
];
