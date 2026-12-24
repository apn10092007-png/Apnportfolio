import type {
  Education,
  Experience,
  PortfolioData,
  Profile,
  Project,
  Service,
  SiteSettings,
  Skill,
} from '@/types/portfolio';

export const DEFAULT_PROFILE: Profile = {
  id: 1,
  name: 'Aathipriyan R.',
  role: 'Full Stack Developer | Freelance Web Developer',
  hero_line_1: 'FULL STACK',
  hero_line_2: 'DEVELOPER',
  introduction:
    'I am a 3rd-year B.Tech Information Technology student passionate about building modern, responsive and user-friendly web applications. I enjoy turning ideas into functional digital experiences through frontend and full-stack development.',
  hero_image_url: null,
  about_heading: "Hi, I'm Aathipriyan",
  about_text:
    "I'm Aathipriyan R., a 3rd-year B.Tech Information Technology student at S.A. Engineering College. I focus on building responsive web applications and creating clean, user-friendly digital experiences.",
  about_image_url: null,
  email: 'aathipriyan2007@gmail.com',
  primary_cta_label: 'View My Work',
  primary_cta_link: '/work',
  secondary_cta_label: 'Contact Me',
  secondary_cta_link: '/#contact',
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'seed-project-1',
    title: 'Pudugai Wellness Center',
    slug: 'pudugai-wellness-center',
    description: 'Wellness center web application with an admin dashboard.',
    category: 'Client Project',
    technologies: ['React', 'Vite', 'Supabase'],
    project_url: 'https://pwconline.site/',
    thumbnail_url: null,
    featured: true,
    published: true,
    display_order: 1,
  },
  {
    id: 'seed-project-2',
    title: 'Blue Moon Builders',
    slug: 'blue-moon-builders',
    description: 'Business web application with an admin dashboard.',
    category: 'Client Project',
    technologies: [],
    project_url: 'https://blue-moon-builders.vercel.app/',
    thumbnail_url: null,
    featured: true,
    published: true,
    display_order: 2,
  },
  {
    id: 'seed-project-3',
    title: 'ShopSphere',
    slug: 'shopsphere',
    description: 'E-commerce web application with an admin portal.',
    category: 'Personal Project',
    technologies: [],
    project_url: 'https://apnx.vercel.app/',
    thumbnail_url: null,
    featured: true,
    published: true,
    display_order: 3,
  },
  {
    id: 'seed-project-4',
    title: 'SpendWise',
    slug: 'spendwise',
    description: 'Personal expense tracking web application.',
    category: 'Personal Project',
    technologies: [],
    project_url: 'https://expense-traker-xi.vercel.app/',
    thumbnail_url: null,
    featured: true,
    published: true,
    display_order: 4,
  },
];

export const DEFAULT_SKILLS: Skill[] = [
  // Technical Skills
  { id: 's-1', name: 'React.js', category: 'technical', show_in_marquee: true, display_order: 1, published: true },
  { id: 's-2', name: 'Next.js', category: 'technical', show_in_marquee: true, display_order: 2, published: true },
  { id: 's-3', name: 'JavaScript', category: 'technical', show_in_marquee: true, display_order: 3, published: true },
  { id: 's-4', name: 'HTML', category: 'technical', show_in_marquee: true, display_order: 4, published: true },
  { id: 's-5', name: 'CSS', category: 'technical', show_in_marquee: true, display_order: 5, published: true },
  { id: 's-6', name: 'Supabase', category: 'technical', show_in_marquee: true, display_order: 6, published: true },
  { id: 's-7', name: 'SQL', category: 'technical', show_in_marquee: true, display_order: 7, published: true },
  { id: 's-8', name: 'Python', category: 'technical', show_in_marquee: true, display_order: 8, published: true },
  { id: 's-9', name: 'Java', category: 'technical', show_in_marquee: true, display_order: 9, published: true },
  { id: 's-10', name: 'Figma', category: 'technical', show_in_marquee: true, display_order: 10, published: true },
  { id: 's-11', name: 'Git', category: 'technical', show_in_marquee: true, display_order: 11, published: true },
  { id: 's-12', name: 'GitHub', category: 'technical', show_in_marquee: true, display_order: 12, published: true },
  { id: 's-13', name: 'Vercel', category: 'technical', show_in_marquee: true, display_order: 13, published: true },
  // AI Tools & Assisted Development
  { id: 's-14', name: 'ChatGPT', category: 'ai_tools', show_in_marquee: true, display_order: 14, published: true },
  { id: 's-15', name: 'Claude', category: 'ai_tools', show_in_marquee: true, display_order: 15, published: true },
  { id: 's-16', name: 'Cursor AI', category: 'ai_tools', show_in_marquee: true, display_order: 16, published: true },
  { id: 's-17', name: 'Antigravity', category: 'ai_tools', show_in_marquee: true, display_order: 17, published: true },
  { id: 's-18', name: 'Codex', category: 'ai_tools', show_in_marquee: true, display_order: 18, published: true },
  { id: 's-19', name: 'Claude Code', category: 'ai_tools', show_in_marquee: true, display_order: 19, published: true },
];

export const DEFAULT_SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'UX/UI Design',
    description: '',
    highlights: [
      'User-Centered Design',
      'Wireframes & Prototypes',
      'Design Systems',
      'Usability Testing',
    ],
    display_order: 1,
    published: true,
  },
  {
    id: 'srv-2',
    title: 'Web Development',
    description: '',
    highlights: [
      'Code Implementation',
      'Performance Optimization',
      'Full Responsiveness',
      'Clean, Scalable Codebase',
    ],
    display_order: 2,
    published: true,
  },
  {
    id: 'srv-3',
    title: 'Scalable Design System',
    description: '',
    highlights: [
      'Component Library Creation',
      'High-Fidelity Design & Prototyping',
      'Interaction Design',
      'Accessibility (WCAG) Compliance',
    ],
    display_order: 3,
    published: true,
  },
];

export const DEFAULT_EDUCATION: Education[] = [
  {
    id: 'edu-1',
    institution: 'S.A. Engineering College',
    degree: 'B.Tech',
    field_of_study: 'Information Technology',
    start_year: null,
    end_year: null,
    description:
      'Currently pursuing 3rd year of B.Tech in Information Technology, focusing on web development and modern software engineering.',
    display_order: 1,
    published: true,
  },
];

export const DEFAULT_EXPERIENCE: Experience[] = [
  {
    id: 'exp-1',
    role: 'Freelance Web Developer',
    organization: 'Client Projects',
    description:
      'Built and deployed web applications with admin dashboards for Pudugai Wellness Center and Blue Moon Builders.',
    start_date: null,
    end_date: null,
    display_order: 1,
    published: true,
  },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  default_theme: 'dark',
  email: 'aathipriyan2007@gmail.com',
  whatsapp_country_code: '+91',
  whatsapp_number: '',
  linkedin_url: '',
  github_url: '',
  instagram_url: '',
  x_url: '',
  youtube_url: '',
  behance_url: '',
  footer_tagline: 'Full Stack Developer',
  copyright_text: 'All rights reserved ⋅ Built by Aathipriyan R.',
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: DEFAULT_PROFILE,
  projects: DEFAULT_PROJECTS,
  skills: DEFAULT_SKILLS,
  services: DEFAULT_SERVICES,
  education: DEFAULT_EDUCATION,
  experience: DEFAULT_EXPERIENCE,
  settings: DEFAULT_SETTINGS,
  source: 'fallback',
};
