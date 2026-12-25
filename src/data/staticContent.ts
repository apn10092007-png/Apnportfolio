/**
 * Static frontend-controlled content for the Hero and About sections.
 * Edit this file directly to change Hero or About text — Supabase is used
 * ONLY for storing/managing the profile portrait and optional About visual URLs.
 */

export const HERO_CONTENT = {
  name: 'Aathipriyan R',
  role: 'Full Stack Developer | Freelance Web Developer',
  heroLine1: 'FULL STACK',
  heroLine2: 'DEVELOPER',
  introduction:
    'I build modern, responsive web applications that turn ideas into meaningful digital experiences through clean design and development.',
  primaryCtaLabel: 'View My Work',
  primaryCtaLink: '/work',
  secondaryCtaLabel: 'Contact Me',
  secondaryCtaLink: '/#contact',
} as const;

export const ABOUT_CONTENT = {
  name: 'Aathipriyan R',
  heading: "Hi, I'm Aathipriyan",
  text: "I'm Aathipriyan R., a 3rd-year B.Tech Information Technology student at S.A. Engineering College. I focus on building responsive web applications and creating clean, user-friendly digital experiences.",
  degreeLabel: 'B.Tech IT',
  yearLabel: '3rd Year',
  focusLabel: 'Full Stack Web',
  stack: ['React', 'Next.js', 'Supabase'] as const,
} as const;
