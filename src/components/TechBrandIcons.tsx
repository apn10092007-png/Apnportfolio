import { useId, type SVGProps } from 'react';
import { Code2, Palette } from 'lucide-react';
import type { SkillCategory } from '@/types/portfolio';

interface BrandIconProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

function ReactLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="2.8" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.6">
        <ellipse cx="16" cy="16" rx="12" ry="4.6" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
      </g>
    </svg>
  );
}

function NextJsLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14" className="fill-foreground" />
      <path
        d="M11.6 21.8V10.6h2.1l8.6 12.1a14 14 0 0 1-1.9 1.2l-6.8-9.6v7.5h-2Zm7-11.2h2v7.6l-2-2.8v-4.8Z"
        className="fill-card"
      />
    </svg>
  );
}

function JavaScriptLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#F7DF1E" />
      <path
        d="M18.3 23.7c.5.9 1.2 1.5 2.4 1.5 1 0 1.6-.5 1.6-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-2.9-1.7-2.9-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 1.9l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.2 1.8 3.2 3.8 0 2.2-1.7 3.4-4 3.4-2.3 0-3.7-1.1-4.4-2.5l1.9-1.1Zm-7.6.2c.4.7.7 1.2 1.6 1.2.8 0 1.3-.3 1.3-1.5v-8.3h2.4v8.3c0 2.5-1.5 3.7-3.6 3.7-1.9 0-3.1-1-3.6-2.2l1.9-1.2Z"
        fill="#101827"
      />
    </svg>
  );
}

function HtmlLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3Z" fill="#E34F26" />
      <path d="M16 5v21.9l7.3-2.8L25 5H16Z" fill="#EF652A" />
      <path
        d="M16 12.6h-4.7l-.3-3.1H16V6.4H7.6l.8 9.2H16v-3Zm0 8-3.4-.9-.2-2.4H9.3l.4 4.8L16 23.8v-3.2Z"
        fill="#EBEBEB"
      />
      <path
        d="M16 12.6v3h4.2l-.4 4.1-3.8 1v3.2l6.3-1.8.8-9.5H16Zm0-6.2v3.1h8.1l.3-3.1H16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function CssLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3Z" fill="#1572B6" />
      <path d="M16 5v21.9l7.3-2.8L25 5H16Z" fill="#33A9DC" />
      <path
        d="M16 12.6H9.8l-.2-3H16V6.4H7.6l.8 9.2H16v-3Zm0 8-3.4-.9-.2-2.4H9.3l.4 4.8L16 23.8v-3.2Z"
        fill="#EBEBEB"
      />
      <path
        d="M16 12.6v3h4.2l-.4 4.1-3.8 1v3.2l6.3-1.8.8-9.5H16Zm0-6.2v3.1h8.1l.3-3.1H16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function SupabaseLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M18.3 28.4c-.7.9-2.2.4-2.2-.8V17.4h11.3c1.6 0 2.5 1.8 1.5 3.1L18.3 28.4Z"
        fill="#3ECF8E"
      />
      <path
        d="M13.7 3.6c.7-.9 2.2-.4 2.2.8v10.2H4.6c-1.6 0-2.5-1.8-1.5-3.1L13.7 3.6Z"
        fill="#24B47E"
      />
      <path
        d="M18.3 28.4c-.7.9-2.2.4-2.2-.8V17.4h11.3c1.6 0 2.5 1.8 1.5 3.1L18.3 28.4Z"
        fill="#3ECF8E"
        fillOpacity="0.8"
      />
    </svg>
  );
}

function SqlLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#38BDF8" />
      <path
        d="M6 7.5v5.5c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V7.5c0 2.1-4.5 3.8-10 3.8S6 9.6 6 7.5Z"
        fill="#2563EB"
      />
      <path
        d="M6 13v5.5c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8V13c0 2.1-4.5 3.8-10 3.8S6 15.1 6 13Z"
        fill="#3B82F6"
      />
      <path
        d="M6 18.5V24c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-5.5c0 2.1-4.5 3.8-10 3.8S6 20.6 6 18.5Z"
        fill="#1D4ED8"
      />
    </svg>
  );
}

function PythonLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M15.9 3c-5.4 0-5.1 2.4-5.1 2.4v2.5h5.2v.8H8.7S5 8.3 5 13.8s3.2 5.3 3.2 5.3h1.9v-2.6s-.1-3.2 3.1-3.2h5.4s3 .1 3-2.9V6.2S22 3 15.9 3Zm-3 1.9a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
        fill="#3776AB"
      />
      <path
        d="M16.1 29c5.4 0 5.1-2.4 5.1-2.4v-2.5H16v-.8h7.3s3.7.4 3.7-5.1-3.2-5.3-3.2-5.3h-1.9v2.6s.1 3.2-3.1 3.2h-5.4s-3-.1-3 2.9v4.2s-.4 3.2 5.7 3.2Zm3-1.9a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function JavaLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.7 19.6c-1.8.4 1.1 1.4 3.3 1.4 2.4 0 4.5-.5 4.5-1.1 0-.4-.8-.6-1.4-.7M10.4 23.2c-1.5.7 1.6 1.8 5.6 1.8s7.2-.9 6.1-1.9"
        stroke="#5382A1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.5 14.2h9.2v3.6c0 2.1-2 3.8-4.6 3.8s-4.6-1.7-4.6-3.8v-3.6Z"
        fill="#5382A1"
      />
      <path
        d="M19.7 15.2h1.6a1.9 1.9 0 0 1 0 3.8h-1.6"
        stroke="#5382A1"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M14.2 11.4c-1.4-1.3 1.5-2.6 0-4.4M17.5 11.6c-1.3-1.3 1.5-2.7.2-4.6"
        stroke="#ED8B00"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M8.5 27.2c4.8 1.1 10.4 1.1 15 0" stroke="#ED8B00" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function FigmaLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M12.2 28a4 4 0 0 0 4-4v-4h-4a4 4 0 1 0 0 8Z" fill="#0ACF83" />
      <path d="M8.2 16a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#A259FF" />
      <path d="M8.2 8a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4Z" fill="#F24E1E" />
      <path d="M16.2 4h4a4 4 0 1 1 0 8h-4V4Z" fill="#FF7262" />
      <circle cx="20.2" cy="16" r="4" fill="#1ABCFE" />
    </svg>
  );
}

function GitLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect
        x="16"
        y="2.2"
        width="19.5"
        height="19.5"
        rx="2.5"
        transform="rotate(45 16 2.2)"
        fill="#F05032"
      />
      <path
        d="M12.6 8.6l3.4 3.4m0 0v8m0-8 4.2 4.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="16" cy="12" r="2.1" fill="#FFFFFF" />
      <circle cx="16" cy="20.2" r="2.1" fill="#FFFFFF" />
      <circle cx="20.2" cy="16.2" r="2.1" fill="#FFFFFF" />
    </svg>
  );
}

function GitHubLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 5.75 3.73 10.62 8.9 12.34.65.12.89-.28.89-.63 0-.31-.01-1.33-.02-2.42-3.62.79-4.38-1.54-4.38-1.54-.59-1.5-1.45-1.9-1.45-1.9-1.18-.81.09-.79.09-.79 1.31.09 2 1.34 2 1.34 1.16 1.99 3.05 1.41 3.79 1.08.12-.84.45-1.41.83-1.74-2.89-.33-5.93-1.45-5.93-6.43 0-1.42.51-2.58 1.34-3.49-.13-.33-.58-1.65.13-3.44 0 0 1.09-.35 3.57 1.33a12.4 12.4 0 0 1 6.5 0c2.48-1.68 3.57-1.33 3.57-1.33.71 1.79.26 3.11.13 3.44.83.91 1.34 2.07 1.34 3.49 0 5-3.04 6.1-5.94 6.42.47.4.88 1.2.88 2.41 0 1.74-.02 3.14-.02 3.57 0 .35.24.75.9.63C25.28 26.62 29 21.75 29 16c0-7.18-5.82-13-13-13Z"
        className="fill-foreground"
      />
    </svg>
  );
}

function VercelLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 4.5 29 27H3L16 4.5Z" className="fill-foreground" />
    </svg>
  );
}

function NetlifyLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2.5 29.5 16 16 29.5 2.5 16 16 2.5Z"
        fill="#00C7B7"
      />
      <path
        d="M11.8 19.6V12.4h2.1l4.3 5.2v-5.2h2v7.2h-2l-4.4-5.2v5.2h-2Z"
        fill="#0E1E25"
      />
    </svg>
  );
}

function ViteLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M29 6.5 16.7 28.4a.8.8 0 0 1-1.4 0L3 6.5a.8.8 0 0 1 .9-1.2l12.1 2.2 12.1-2.2a.8.8 0 0 1 .9 1.2Z" fill="#646CFF" />
      <path d="M22.2 3.2 13.5 5l-.5 8.1 3.7-.9-1.1 5.6 2.3-.7-.8 6.4 6.5-12.5-3.4.7 2-8.5Z" fill="#FFD02F" />
    </svg>
  );
}

function TailwindLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 7.5c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3 2.2 1.5 1.5 3.3 3.3 7.2 3.3 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3-2.2-1.5-1.5-3.3-3.3-7.2-3.3ZM8 17c-4.3 0-7 2.1-8 6.4 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3 2.2 1.5 1.5 3.3 3.3 7.2 3.3 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3-2.2-1.5-1.5-3.3-3.3-7.2-3.3Z"
        transform="translate(1 0) scale(0.94)"
        fill="#38BDF8"
      />
    </svg>
  );
}

function TypeScriptLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#3178C6" />
      <path
        d="M17.3 17.5h-3v9.2h-2.5v-9.2h-3v-2.1h8.5v2.1Zm1.3 6.8c.5.5 1.5 1.1 2.7 1.1 1.1 0 1.7-.5 1.7-1.1 0-.7-.5-1-1.8-1.5l-.6-.2c-1.8-.7-2.9-1.6-2.9-3.4 0-1.8 1.5-3.1 3.8-3.1 1.4 0 2.5.4 3.2 1l-1 1.9c-.6-.4-1.3-.8-2.2-.8s-1.5.4-1.5 1c0 .6.5.9 1.6 1.3l.6.2c2 .8 3.2 1.6 3.2 3.5 0 2-1.6 3.3-4.2 3.3-1.6 0-2.9-.5-3.7-1.2l1.1-2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function OpenAiLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g className="stroke-foreground" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 5.5a5.2 5.2 0 0 1 4.5 2.6l.5.9-5 2.9-5-2.9a5.2 5.2 0 0 1 5-3.5Z" />
        <path d="M24.8 10.6a5.2 5.2 0 0 1 0 5.2l-.5.9-5-2.9v-5.8a5.2 5.2 0 0 1 5.5 2.6Z" />
        <path d="M24.8 21.4a5.2 5.2 0 0 1-4.5 2.6h-1l-2.9-5 5-2.9a5.2 5.2 0 0 1 3.4 5.3Z" />
        <path d="M16 26.5a5.2 5.2 0 0 1-4.5-2.6l-.5-.9 5-2.9 5 2.9a5.2 5.2 0 0 1-5 3.5Z" />
        <path d="M7.2 21.4a5.2 5.2 0 0 1 0-5.2l.5-.9 5 2.9V24a5.2 5.2 0 0 1-5.5-2.6Z" />
        <path d="M7.2 10.6A5.2 5.2 0 0 1 11.7 8h1l2.9 5-5 2.9a5.2 5.2 0 0 1-3.4-5.3Z" />
      </g>
    </svg>
  );
}

function ClaudeLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g stroke="#D97757" strokeWidth="2.4" strokeLinecap="round">
        <line x1="16" y1="3.5" x2="16" y2="28.5" />
        <line x1="3.5" y1="16" x2="28.5" y2="16" />
        <line x1="7.2" y1="7.2" x2="24.8" y2="24.8" />
        <line x1="24.8" y1="7.2" x2="7.2" y2="24.8" />
      </g>
      <circle cx="16" cy="16" r="3" fill="#D97757" />
    </svg>
  );
}

function ClaudeCodeLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="4.5" width="27" height="23" rx="5" fill="#172235" stroke="#D97757" strokeWidth="1.8" />
      <path d="M8.5 12.2 13 16l-4.5 3.8" stroke="#D97757" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="15.5" y1="19.5" x2="22.5" y2="19.5" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="22" cy="11.5" r="2.2" fill="#D97757" />
    </svg>
  );
}

function CursorLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 3 27.5 9.6v12.8L16 29 4.5 22.4V9.6L16 3Z" className="fill-foreground/90" />
      <path d="M16 3 27.5 9.6 16 16.3 4.5 9.6 16 3Z" className="fill-foreground/45" />
      <path d="M16 16.3 27.5 9.6v12.8L16 29V16.3Z" className="fill-foreground/20" />
      <path d="M16 8.5 23 16l-4.3 1.2-2.7 5.8L16 8.5Z" className="fill-card" />
    </svg>
  );
}

function CodexLogo({ className }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="26" height="23" rx="5.5" className="fill-foreground" />
      <path
        d="M9.5 12.2 14 16l-4.5 3.8"
        className="stroke-card"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="16.5" y1="19.6" x2="22.5" y2="19.6" className="stroke-skyaccent" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function AntigravityLogo({ className }: BrandIconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="6" y1="26" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="13" fill={`url(#${gradId})`} fillOpacity="0.14" stroke={`url(#${gradId})`} strokeWidth="1.6" />
      <path
        d="M16 7.5 23.2 23.5h-3.3l-1.6-3.8h-4.6l-1.6 3.8H8.8L16 7.5Zm0 6.1-1.4 3.6h2.8L16 13.6Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function TechBrandIcon({
  name,
  category,
  className = 'w-7 h-7 md:w-12 md:h-12',
}: {
  name: string;
  category: SkillCategory;
  className?: string;
}) {
  const n = name.trim().toLowerCase();

  if (n.includes('react')) return <ReactLogo className={className} />;
  if (n.includes('next')) return <NextJsLogo className={className} />;
  if (n.includes('typescript') || n === 'ts') return <TypeScriptLogo className={className} />;
  if (n.includes('javascript') || n === 'js') return <JavaScriptLogo className={className} />;
  if (n.includes('html')) return <HtmlLogo className={className} />;
  if (n.includes('tailwind')) return <TailwindLogo className={className} />;
  if (n.includes('css')) return <CssLogo className={className} />;
  if (n.includes('supabase')) return <SupabaseLogo className={className} />;
  if (n.includes('sql') || n.includes('postgres')) return <SqlLogo className={className} />;
  if (n.includes('python')) return <PythonLogo className={className} />;
  if (n.includes('java')) return <JavaLogo className={className} />;
  if (n.includes('figma')) return <FigmaLogo className={className} />;
  if (n.includes('github')) return <GitHubLogo className={className} />;
  if (n.includes('git')) return <GitLogo className={className} />;
  if (n.includes('vercel')) return <VercelLogo className={className} />;
  if (n.includes('netlify')) return <NetlifyLogo className={className} />;
  if (n.includes('vite')) return <ViteLogo className={className} />;
  if (n.includes('claude code')) return <ClaudeCodeLogo className={className} />;
  if (n.includes('claude')) return <ClaudeLogo className={className} />;
  if (n.includes('chatgpt') || n.includes('openai')) return <OpenAiLogo className={className} />;
  if (n.includes('cursor')) return <CursorLogo className={className} />;
  if (n.includes('antigravity')) return <AntigravityLogo className={className} />;
  if (n.includes('codex')) return <CodexLogo className={className} />;

  return category === 'design' ? (
    <Palette className={`${className} text-primary dark:text-skyaccent`} strokeWidth={1.7} />
  ) : (
    <Code2 className={`${className} text-primary dark:text-skyaccent`} strokeWidth={1.7} />
  );
}
