import { Code2, Globe, Layout, ShoppingBag, Sparkles, User, Wallet } from 'lucide-react';

interface ProjectPlaceholderProps {
  title: string;
  category: string;
  variant?: 'tall' | 'landscape';
  index?: number;
}

const ICONS = [Globe, Layout, ShoppingBag, Wallet, Code2, Sparkles];

const GRADIENTS = [
  'from-[#172235] via-[#121c2e] to-[#0d1522]',
  'from-[#132036] via-[#172235] to-[#0f1726]',
  'from-[#15243b] via-[#111b2c] to-[#0e1524]',
  'from-[#172235] via-[#162742] to-[#0d1421]',
];

export function ProjectPlaceholder({
  title,
  category,
  variant = 'landscape',
  index = 0,
}: ProjectPlaceholderProps) {
  const Icon = ICONS[index % ICONS.length];
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${gradient} flex flex-col justify-between p-5 select-none`}
    >
      {/* Subtle dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, hsl(var(--sky) / 0.65) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Subtle sky-blue ambient highlight */}
      <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-skyaccent/15 blur-3xl" />

      {/* Faux browser chrome */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-skyaccent/80" />
        </div>
        <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
          {category}
        </span>
      </div>

      {/* Center visual preview wireframe */}
      <div
        className={`relative z-10 my-auto flex flex-col items-center justify-center text-center ${
          variant === 'tall' ? 'py-6' : 'py-4'
        }`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-skyaccent/35 bg-primary/20 text-skyaccent">
          <Icon className="h-6 w-6" />
        </div>
        <p className="max-w-[90%] text-sm font-semibold tracking-tight text-white/95 sm:text-base">
          {title}
        </p>
        <div className="mt-3 flex w-full max-w-[200px] flex-col gap-1.5 opacity-60">
          <div className="h-1.5 w-3/4 mx-auto rounded-full bg-white/20" />
          <div className="h-1.5 w-1/2 mx-auto rounded-full bg-skyaccent/45" />
        </div>
      </div>

      {/* Bottom placeholder note */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-white/50">
        <span>Preview Placeholder</span>
        <span className="h-1.5 w-1.5 rounded-full bg-skyaccent/80" />
      </div>
    </div>
  );
}

interface HeroPortraitPlaceholderProps {
  name: string;
}

export function HeroPortraitPlaceholder({ name }: HeroPortraitPlaceholderProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[32px] border border-border bg-gradient-to-b from-card via-accent/60 to-card shadow-lg">
      {/* Subtle inner highlight */}
      <div className="pointer-events-none absolute -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />

      {/* Subtle concentric rings */}
      <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-primary/40 bg-background/60 shadow-inner">
        <div className="absolute inset-2 rounded-full border border-dashed border-primary/35" />
        <User className="h-12 w-12 text-primary/85 sm:h-14 sm:w-14" strokeWidth={1.5} />
        <span className="absolute -bottom-2 rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-primary-foreground">
          {initials || 'AR'}
        </span>
      </div>

      <p className="relative mt-6 text-xs font-medium tracking-wide text-foreground/85">
        {name}
      </p>
      <p className="relative mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        Upload photo in /admin
      </p>
    </div>
  );
}
