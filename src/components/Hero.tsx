import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import type { Profile } from '@/types/portfolio';
import { HeroPortraitPlaceholder } from './PlaceholderMedia';

interface HeroProps {
  profile: Profile;
}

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

export function Hero({ profile }: HeroProps) {
  const navigate = useNavigate();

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
      className="relative overflow-x-clip pt-[108px] sm:pt-[124px] md:pt-[180px] pb-6 md:pb-[40px] px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]"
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
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-full text-[clamp(30px,9.5vw,52px)] md:text-[clamp(38px,8vw,120px)] font-black uppercase leading-none tracking-[-0.02em] text-foreground select-none break-words"
          >
            {profile.hero_line_1 || 'FULL STACK'}
          </motion.h1>

          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="block w-full text-[clamp(30px,9.5vw,52px)] md:text-[clamp(38px,8vw,120px)] font-black uppercase leading-none tracking-[-0.02em] text-primary select-none break-words"
          >
            {profile.hero_line_2 || 'DEVELOPER'}
          </motion.span>

          {/* Centered portrait overlapping the headline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            whileHover={{
              y: -8,
              rotate: -2,
              scale: 1.03,
              transition: { duration: 0.6, ease: 'easeInOut' },
            }}
            className="relative mt-6 md:mt-0 md:absolute md:top-[clamp(48px,7vw,105px)] z-30 h-[230px] w-[200px] sm:h-[260px] sm:w-[225px] md:h-[clamp(260px,24vw,340px)] md:w-[clamp(220px,21vw,295px)] will-change-transform"
          >
            {profile.hero_image_url ? (
              <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-border bg-card shadow-lg">
                <img
                  src={profile.hero_image_url}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            ) : (
              <HeroPortraitPlaceholder name={profile.name} />
            )}
          </motion.div>
        </div>

        {/* Spacer below overlapping portrait on md+ matching reference */}
        <div className="h-8 md:h-[clamp(190px,18vw,250px)]" aria-hidden="true" />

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
              {profile.role}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: 'easeOut' }}
              className="mt-2 text-sm md:text-base leading-relaxed text-foreground/70"
            >
              {profile.introduction}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: 'easeOut' }}
              className="mt-2 text-base md:text-lg font-bold text-primary"
            >
              {profile.name}
            </motion.p>
          </div>

          <div className="flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center md:justify-end gap-3 shrink-0">
            {profile.primary_cta_link.startsWith('/') &&
            !profile.primary_cta_link.startsWith('/#') ? (
              <Link
                to={profile.primary_cta_link}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
              >
                {profile.primary_cta_label || 'View My Work'}
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleCta(profile.primary_cta_link)}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
              >
                {profile.primary_cta_label || 'View My Work'}
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCta(profile.secondary_cta_link || '/#contact')}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-[18px] py-[12px] md:px-7 md:py-3 text-sm md:text-base font-medium text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              {profile.secondary_cta_label || 'Contact Me'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
