import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { HERO_CONTENT } from '@/data/staticContent';

interface ParticleConfig {
  top: string;
  left: string;
  size: number;
  maxOpacity: number;
  xPath: number[];
  yPath: number[];
  duration: number;
  delay: number;
}

// Deterministic seeded PRNG so particle layout is stable across renders
function createSeededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Hero() {
  const navigate = useNavigate();
  const [enableDesktopFloat, setEnableDesktopFloat] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnableDesktopFloat(mqDesktop.matches && !mqReduced.matches);
    update();
    mqDesktop.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
    };
  }, []);

  const particles = useMemo<ParticleConfig[]>(() => {
    const rand = createSeededRandom(42);
    return Array.from({ length: 32 }, () => {
      const xAmp = () => (rand() - 0.5) * 30;
      const yAmp = () => (rand() - 0.5) * 30;
      return {
        top: `${8 + rand() * 82}%`,
        left: `${3 + rand() * 94}%`,
        size: 2.5 + rand() * 8.5,
        maxOpacity: 0.2 + rand() * 0.35,
        xPath: [0, xAmp(), xAmp(), xAmp(), xAmp(), 0],
        yPath: [0, yAmp(), yAmp(), yAmp(), yAmp(), 0],
        duration: 4 + rand() * 3,
        delay: rand() * 2,
      };
    });
  }, []);

  const handleCta = (href: string) => {
    if (href.startsWith('/#')) {
      document.querySelector(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(href);
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-[108px] sm:pt-[124px] md:pt-[152px] xl:pt-[164px] pb-6 md:pb-[40px] px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]"
    >
      {/* Subtle ambient background highlight */}
      <div className="pointer-events-none absolute left-1/2 top-28 -z-10 h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />

      {/* Reference-matched floating particle dots (lighter count on mobile, full set on desktop) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {particles.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0 }}
            animate={{
              opacity: p.maxOpacity,
              x: p.xPath,
              y: p.yPath,
            }}
            transition={{
              opacity: { duration: 0.4, delay: p.delay * 0.2 },
              x: {
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              },
              y: {
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            className={`hero-particle absolute rounded-full bg-skyaccent/45 will-change-transform ${
              idx >= 12 ? 'hidden md:block' : ''
            }`}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center">
        {/* Stacked Display Headline + Overlapping Portrait matching reference */}
        <div className="relative flex w-full flex-col items-center leading-none text-center">
          <h1 className="relative z-10 w-full text-[clamp(30px,9.5vw,52px)] md:text-[clamp(38px,8vw,120px)] font-black uppercase leading-none tracking-[-0.02em] text-foreground select-none break-words">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="block w-full"
            >
              {HERO_CONTENT.heroLine1}
            </motion.span>{' '}
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
              className="block w-full text-primary"
            >
              {HERO_CONTENT.heroLine2}
            </motion.span>
          </h1>

          {/* Centered portrait: mobile layout untouched; desktop/laptop scaled & tucked below headline baseline so all letters stay readable */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            whileHover={{
              y: -6,
              rotate: -1.5,
              scale: 1.025,
              transition: { duration: 0.45, ease: 'easeOut' },
            }}
            className="relative mt-6 md:mt-0 md:absolute md:top-[calc(100%-6px)] z-30 h-[230px] w-[200px] sm:h-[260px] sm:w-[225px] md:h-[clamp(236px,20vw,292px)] md:w-[clamp(200px,17.2vw,250px)] will-change-transform"
          >
            <motion.div
              animate={enableDesktopFloat ? { y: [0, -5, 0] } : { y: 0 }}
              transition={
                enableDesktopFloat
                  ? { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0 }
              }
              className="relative h-full w-full will-change-transform"
            >
              {/* Restrained electric-blue offset accent frame (desktop/laptop only) */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[32px] border border-primary/45 bg-primary/[0.04]"
              />

              <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-border md:border-primary/35 md:ring-1 md:ring-skyaccent/20 bg-card shadow-lg">
                <img
                  src={HERO_CONTENT.profileImageUrl}
                  alt={`${HERO_CONTENT.name} – Full Stack Developer and Freelance Web Developer`}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Spacer below centered portrait (mobile h-8 untouched; md+ clears portrait + offset frame cleanly) */}
        <div className="h-8 md:h-[clamp(258px,21.8vw,320px)]" aria-hidden="true" />

        {/* Bottom hero bar — Bio left (staggered line reveals), CTAs right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="w-full flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between gap-6 md:gap-8"
        >
          <div className="w-full md:w-[380px] lg:w-[440px] text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: 'easeOut' }}
              className="text-base md:text-lg font-bold text-foreground"
            >
              {HERO_CONTENT.role}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: 'easeOut' }}
              className="mt-2 text-sm md:text-base leading-relaxed text-foreground/70"
            >
              {HERO_CONTENT.introduction}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: 'easeOut' }}
              className="mt-2 text-base md:text-lg font-bold text-primary"
            >
              {HERO_CONTENT.name}
            </motion.p>
          </div>

          <div className="flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center md:justify-end gap-3 shrink-0">
            {HERO_CONTENT.primaryCtaLink.startsWith('/') &&
            !HERO_CONTENT.primaryCtaLink.startsWith('/#') ? (
              <Link
                to={HERO_CONTENT.primaryCtaLink}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
              >
                {HERO_CONTENT.primaryCtaLabel}
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleCta(HERO_CONTENT.primaryCtaLink)}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
              >
                {HERO_CONTENT.primaryCtaLabel}
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCta(HERO_CONTENT.secondaryCtaLink)}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-[18px] py-[12px] md:px-7 md:py-3 text-sm md:text-base font-medium text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              {HERO_CONTENT.secondaryCtaLabel}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
