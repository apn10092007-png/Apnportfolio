import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Check, CircleDot } from 'lucide-react';
import offerDeploy from '@/assets/offer-deploy.png';
import offerFullstack from '@/assets/offer-fullstack.png';
import offerUi from '@/assets/offer-ui.png';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
import type { Service } from '@/types/portfolio';
import { HeadingReveal } from './TextReveal';

interface ServicesStackProps {
  services: Service[];
}

type IllustrationKey = 'ui' | 'fullstack' | 'deploy';

const ILLUSTRATION_SRC: Record<IllustrationKey, string> = {
  ui: offerUi,
  fullstack: offerFullstack,
  deploy: offerDeploy,
};

function getIllustrationKey(service: Service, index: number): IllustrationKey {
  const title = service.title.toLowerCase();
  if (title.includes('web/app') || title.includes('development')) {
    return 'fullstack';
  }
  if (title.includes('scalable') || title.includes('system') || title.includes('deploy')) {
    return 'deploy';
  }
  if (title.includes('ux') || title.includes('ui') || title.includes('design')) {
    return 'ui';
  }
  const fallback: IllustrationKey[] = ['ui', 'fullstack', 'deploy'];
  return fallback[index % fallback.length];
}

interface DeveloperIllustrationProps {
  activeKey: IllustrationKey;
  activeTitle: string;
}

/**
 * Preserves the existing 3D cartoon developer illustration and its smooth animations:
 * - Fade + upward entrance when entering viewport (desktop & mobile).
 * - Continuous gentle vertical float (y: 0 -> -10px -> 0, easeInOut).
 * - Subtle desktop hover scale.
 * - Crisp 300ms opacity cross-fade across the 3 board variants.
 */
function DeveloperIllustration({ activeKey, activeTitle }: DeveloperIllustrationProps) {
  const keys: IllustrationKey[] = ['ui', 'fullstack', 'deploy'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="relative w-full h-full aspect-square will-change-transform"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.025,
          transition: { duration: 0.3, ease: 'easeOut' },
        }}
        className="relative w-full h-full will-change-transform"
      >
        {keys.map((key) => {
          const isActive = key === activeKey;
          return (
            <div
              key={key}
              className={`absolute inset-0 transition-opacity duration-300 ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
              }`}
            >
              <img
                src={ILLUSTRATION_SRC[key]}
                alt={isActive ? `${activeTitle} illustration` : ''}
                aria-hidden={!isActive}
                className="h-full w-full object-contain select-none"
                draggable={false}
              />
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

interface ServiceCardContentProps {
  service: Service;
  isAccentCard: boolean;
  onEnquire: (title: string) => void;
}

/**
 * Exact reference card structure (top to bottom):
 * 1. Header row: geometric icon + bold title (no description, no extra details)
 * 2. 4 bullet highlights with bold checkmark icons
 * 3. "Enquire ↗" pill button
 */
function ServiceCardContent({
  service,
  isAccentCard,
  onEnquire,
}: ServiceCardContentProps) {
  return (
    <>
      <div>
        <div className="flex items-center gap-4">
          <CircleDot
            className="h-6 w-6 md:h-6 md:w-6 shrink-0 text-foreground"
            strokeWidth={2}
          />
          <h3 className="text-xl md:text-2xl font-bold text-foreground">
            {service.title}
          </h3>
        </div>

        <ul className="mt-7 mb-8 space-y-3">
          {service.highlights.map((item) => (
            <li
              key={item}
              className={`flex items-center gap-3 text-sm md:text-base ${
                isAccentCard ? 'text-accent-foreground/85' : 'text-foreground/80'
              }`}
            >
              <Check
                className="h-5 w-5 shrink-0 text-primary dark:text-skyaccent"
                strokeWidth={3}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex justify-start">
        <button
          type="button"
          onClick={() => onEnquire(service.title)}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-[6px] md:gap-2 rounded-full bg-primary px-[18px] py-[12px] md:px-8 md:py-3 text-sm md:text-base font-medium text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary-hover hover:shadow-lg active:scale-[0.98]"
        >
          Enquire
          <ArrowUpRight className="h-[18px] w-[18px]" />
        </button>
      </div>
    </>
  );
}

interface StackingCardProps {
  service: Service;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isTopActive: boolean;
  onEnquire: (title: string) => void;
}

/**
 * Exact reference continuous scroll-linked 3-card stacking transforms:
 * - Card 0: scales 1 -> 0.91 and shifts y 0% -> -3% as Card 1 slides up.
 * - Card 1+: enters from translateY(100%) -> 0% over its segment, then scales
 *   1 -> 0.94 and shifts y 0% -> -3% as the next card rises.
 */
function StackingCard({
  service,
  index,
  total,
  progress,
  isTopActive,
  onEnquire,
}: StackingCardProps) {
  const isAccentCard = index % 2 === 0;
  const segments = Math.max(1, total - 1);
  const segSize = 1 / segments;

  const y = useTransform(progress, (p) => {
    if (index === 0) {
      const t = Math.min(1, Math.max(0, p / segSize));
      return `${-t * 3}%`;
    }
    const enterStart = (index - 1) * segSize;
    const enterEnd = index * segSize;
    if (p <= enterStart) return '100%';
    if (p < enterEnd) {
      const s = (p - enterStart) / segSize;
      return `${(1 - s) * 100}%`;
    }
    if (index < total - 1) {
      const settleStart = enterEnd;
      const settleEnd = (index + 1) * segSize;
      const m = Math.min(1, Math.max(0, (p - settleStart) / (settleEnd - settleStart)));
      return `${-m * 3}%`;
    }
    return '0%';
  });

  const scale = useTransform(progress, (p) => {
    if (index === 0) {
      const t = Math.min(1, Math.max(0, p / segSize));
      return 1 - t * 0.09;
    }
    const enterEnd = index * segSize;
    if (p < enterEnd || index === total - 1) return 1;
    const settleEnd = (index + 1) * segSize;
    const m = Math.min(1, Math.max(0, (p - enterEnd) / (settleEnd - enterEnd)));
    return 1 - m * 0.06;
  });

  const visibility = useTransform(progress, (p) => {
    if (index === 0) return 'visible';
    const enterStart = (index - 1) * segSize;
    return p > enterStart ? 'visible' : 'hidden';
  });

  return (
    <motion.div
      style={{
        y,
        scale,
        visibility,
        zIndex: index + 1,
        pointerEvents: isTopActive ? 'auto' : 'none',
      }}
      className={`absolute inset-0 h-full flex flex-col justify-between rounded-[40px] md:rounded-[48px] border-2 p-[24px] md:p-[48px] lg:p-[56px] will-change-transform shadow-xl ${
        isAccentCard
          ? 'border-primary/50 bg-accent text-accent-foreground'
          : 'border-border bg-card text-foreground'
      }`}
    >
      <ServiceCardContent
        service={service}
        isAccentCard={isAccentCard}
        onEnquire={onEnquire}
      />
    </motion.div>
  );
}

export function ServicesStack({ services }: ServicesStackProps) {
  const published = services.filter((s) => s.published);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (published.length <= 1) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const idx = Math.min(Math.floor(clamped * published.length), published.length - 1);
    setActiveIndex(idx);
  });

  if (published.length === 0) return null;

  const activeService = published[activeIndex] ?? published[0];
  const activeKey = getIllustrationKey(activeService, activeIndex);
  const mobileActiveService = published[mobileActiveIndex] ?? published[0];
  const mobileActiveKey = getIllustrationKey(mobileActiveService, mobileActiveIndex);

  const scrollToContact = (serviceTitle: string) => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('portfolio:select-service', { detail: serviceTitle }));
    }
  };

  const jumpToService = (idx: number) => {
    const el = containerRef.current;
    if (!el || published.length <= 1) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target = top + (idx / (published.length - 1)) * scrollable;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative bg-background">
      {/* Desktop / Tablet sticky scroll-stacking experience (300vh for 3 cards) */}
      <div
        ref={containerRef}
        className="hidden md:block relative"
        style={{ height: `${Math.max(200, published.length * 100)}vh` }}
      >
        <div className="sticky top-2 h-screen flex items-center justify-center overflow-hidden px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]">
          {/* Subtle ambient navy/blue highlights matching reference placement */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/4 left-[-6%] h-72 w-72 rounded-full bg-primary/15 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1/4 right-[-6%] h-72 w-72 rounded-full bg-skyaccent/10 blur-[120px]"
          />

          <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center md:gap-8 lg:gap-20 xl:gap-24">
            {/* Left column: Heading + Subtitle directly above 3D developer illustration */}
            <div className="flex flex-col items-center text-center shrink-0">
              <HeadingReveal
                heading="What I Offer"
                subtitle="End-to-end product design and development"
                className="mb-4"
                headingClassName="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground"
                subtitleClassName="mt-2.5 text-sm lg:text-base text-muted-foreground max-w-xs lg:max-w-sm mx-auto"
              />

              <div className="relative flex items-center justify-center">
                {/* Vertical step indicator dots */}
                <div className="hidden lg:flex absolute -left-8 top-1/2 -translate-y-1/2 flex-col gap-2.5">
                  {published.map((srv, idx) => (
                    <button
                      key={srv.id}
                      type="button"
                      aria-label={`View ${srv.title}`}
                      onClick={() => jumpToService(idx)}
                      className={`rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'h-7 w-2 bg-primary'
                          : 'h-2 w-2 bg-border hover:bg-primary/60'
                      }`}
                    />
                  ))}
                </div>

                {/* Illustration container matching reference 420px x 420px proportions */}
                <div className="md:w-[220px] lg:w-[360px] xl:w-[420px] aspect-square shrink-0">
                  <DeveloperIllustration
                    activeKey={activeKey}
                    activeTitle={activeService.title}
                  />
                </div>
              </div>
            </div>

            {/* Right continuous scroll-stacking card deck (reference 440px x 440px) */}
            <div className="relative w-full md:w-[380px] lg:w-[440px] h-[420px] md:h-[440px] shrink-0 overflow-visible">
              {published.map((service, idx) => (
                <StackingCard
                  key={service.id}
                  service={service}
                  index={idx}
                  total={published.length}
                  progress={scrollYProgress}
                  isTopActive={idx === activeIndex}
                  onEnquire={scrollToContact}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile layout: Heading + Visible Developer Illustration + Sticky Scroll-Stacking Cards */}
      <div className="md:hidden px-4 sm:px-8 pt-14 pb-16 overflow-x-clip">
        <HeadingReveal
          heading="What I Offer"
          subtitle="End-to-end product design and development"
          className="text-center mb-6"
          headingClassName="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground"
          subtitleClassName="mt-2.5 text-sm text-muted-foreground max-w-sm mx-auto"
        />

        {/* Visible, centered illustration on mobile — never hidden, never overlaps cards */}
        <div className="relative mx-auto mb-6 sm:mb-8 w-[200px] sm:w-[270px] aspect-square">
          <DeveloperIllustration
            activeKey={mobileActiveKey}
            activeTitle={mobileActiveService.title}
          />
        </div>

        {/* Mobile sticky scroll-stacking cards */}
        <div className="space-y-6">
          {published.map((service, idx) => {
            const isAccentCard = idx % 2 === 0;
            const stickyTop = 80 + Math.min(idx, 2) * 12;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                onViewportEnter={() => setMobileActiveIndex(idx)}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: idx + 1,
                }}
                className={`sticky min-h-[300px] sm:min-h-[340px] rounded-[28px] sm:rounded-[40px] border-2 p-5 sm:p-8 flex flex-col justify-between shadow-lg ${
                  isAccentCard
                    ? 'border-primary/50 bg-accent text-accent-foreground'
                    : 'border-border bg-card text-foreground'
                }`}
              >
                <ServiceCardContent
                  service={service}
                  isAccentCard={isAccentCard}
                  onEnquire={scrollToContact}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
