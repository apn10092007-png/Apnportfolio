import profilePortrait from '@/assets/profile.jpeg';

/**
 * Static frontend-controlled content for the Hero and About sections.
 * Neither section depends on Supabase for text or images.
 */

export const HERO_CONTENT = {
  name: 'Aathipriyan R',
  role: 'Full Stack Developer | Freelance Web Developer',
  heroLine1: 'FULL STACK',
  heroLine2: 'DEVELOPER',
  introduction:
    'I build modern, responsive web applications that turn ideas into meaningful digital experiences through clean design and development.',
  profileImageUrl: profilePortrait,
  primaryCtaLabel: 'View My Work',
  primaryCtaLink: '/work',
  secondaryCtaLabel: 'Contact Me',
  secondaryCtaLink: '/#contact',
} as const;

export const ABOUT_CONTENT = {
  name: 'Aathipriyan R',
  heading: 'About Me',
  text: "I'm Aathipriyan R, a Full Stack Developer and Freelance Web Developer building modern, responsive web applications with React.js, Next.js, TypeScript, and Supabase. I enjoy turning ideas into clean, user-friendly digital experiences for clients and businesses.",
  degreeLabel: 'B.Tech IT',
  yearLabel: 'Pre-Final Year',
  roleLabel: 'Full Stack Developer',
  focusLabel: 'Web Application Development',
  stack: ['React', 'Next.js', 'Supabase'] as const,
} as const;
