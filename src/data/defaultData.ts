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
  // Design Skills (14 items — exact reference order & wording)
  { id: 'ds-1', name: 'UX Research', category: 'design', show_in_marquee: false, display_order: 1, published: true },
  { id: 'ds-2', name: 'Design Thinking', category: 'design', show_in_marquee: false, display_order: 2, published: true },
  { id: 'ds-3', name: 'User Personas', category: 'design', show_in_marquee: false, display_order: 3, published: true },
  { id: 'ds-4', name: 'User Journeys', category: 'design', show_in_marquee: false, display_order: 4, published: true },
  { id: 'ds-5', name: 'Information Architecture', category: 'design', show_in_marquee: false, display_order: 5, published: true },
  { id: 'ds-6', name: 'Wireframing', category: 'design', show_in_marquee: false, display_order: 6, published: true },
  { id: 'ds-7', name: 'High-Fidelity UI Design', category: 'design', show_in_marquee: false, display_order: 7, published: true },
  { id: 'ds-8', name: 'Interaction Design', category: 'design', show_in_marquee: false, display_order: 8, published: true },
  { id: 'ds-9', name: 'Design Systems', category: 'design', show_in_marquee: false, display_order: 9, published: true },
  { id: 'ds-10', name: 'Accessibility (WCAG)', category: 'design', show_in_marquee: false, display_order: 10, published: true },
  { id: 'ds-11', name: 'Usability Testing', category: 'design', show_in_marquee: false, display_order: 11, published: true },
  { id: 'ds-12', name: 'Prototyping (Figma)', category: 'design', show_in_marquee: false, display_order: 12, published: true },
  { id: 'ds-13', name: 'Visual Design', category: 'design', show_in_marquee: false, display_order: 13, published: true },
  { id: 'ds-14', name: 'Branding', category: 'design', show_in_marquee: false, display_order: 14, published: true },
  // Tech Skills (16 items)
  { id: 'ts-1', name: 'React.js', category: 'tech', show_in_marquee: true, display_order: 15, published: true },
  { id: 'ts-2', name: 'Next.js', category: 'tech', show_in_marquee: true, display_order: 16, published: true },
  { id: 'ts-3', name: 'JavaScript', category: 'tech', show_in_marquee: true, display_order: 17, published: true },
  { id: 'ts-4', name: 'HTML', category: 'tech', show_in_marquee: true, display_order: 18, published: true },
  { id: 'ts-5', name: 'CSS', category: 'tech', show_in_marquee: true, display_order: 19, published: true },
  { id: 'ts-6', name: 'TypeScript', category: 'tech', show_in_marquee: true, display_order: 20, published: true },
  { id: 'ts-7', name: 'Tailwind CSS', category: 'tech', show_in_marquee: true, display_order: 21, published: true },
  { id: 'ts-8', name: 'Supabase', category: 'tech', show_in_marquee: true, display_order: 22, published: true },
  { id: 'ts-9', name: 'SQL', category: 'tech', show_in_marquee: true, display_order: 23, published: true },
  { id: 'ts-10', name: 'Python', category: 'tech', show_in_marquee: true, display_order: 24, published: true },
  { id: 'ts-11', name: 'Java', category: 'tech', show_in_marquee: true, display_order: 25, published: true },
  { id: 'ts-12', name: 'Vite', category: 'tech', show_in_marquee: true, display_order: 26, published: true },
  { id: 'ts-13', name: 'Figma', category: 'tech', show_in_marquee: true, display_order: 27, published: true },
  { id: 'ts-14', name: 'Git', category: 'tech', show_in_marquee: true, display_order: 28, published: true },
  { id: 'ts-15', name: 'GitHub', category: 'tech', show_in_marquee: true, display_order: 29, published: true },
  { id: 'ts-16', name: 'Vercel', category: 'tech', show_in_marquee: true, display_order: 30, published: true },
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
