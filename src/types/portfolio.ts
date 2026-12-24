export interface Profile {
  id: number;
  name: string;
  role: string;
  hero_line_1: string;
  hero_line_2: string;
  introduction: string;
  hero_image_url: string | null;
  about_heading: string;
  about_text: string;
  about_image_url: string | null;
  email: string;
  primary_cta_label: string;
  primary_cta_link: string;
  secondary_cta_label: string;
  secondary_cta_link: string;
  updated_at?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  technologies: string[];
  project_url: string;
  thumbnail_url: string | null;
  featured: boolean;
  published: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export type SkillCategory = 'technical' | 'ai_tools';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon?: string | null;
  show_in_marquee: boolean;
  display_order: number;
  published: boolean;
  created_at?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: string | null;
  end_year: string | null;
  description: string;
  display_order: number;
  published: boolean;
  created_at?: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  description: string;
  start_date: string | null;
  end_date: string | null;
  display_order: number;
  published: boolean;
  created_at?: string;
}

export interface SiteSettings {
  id: number;
  default_theme: 'dark' | 'light';
  email: string;
  whatsapp_country_code: string;
  whatsapp_number: string;
  linkedin_url: string;
  github_url: string;
  instagram_url: string;
  x_url: string;
  youtube_url: string;
  behance_url: string;
  footer_tagline: string;
  copyright_text: string;
  updated_at?: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  services: Service[];
  education: Education[];
  experience: Experience[];
  settings: SiteSettings;
  source: 'supabase' | 'fallback';
}
