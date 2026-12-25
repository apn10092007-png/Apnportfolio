import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Layers, Palette } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/staticContent';
import { VIEWPORT_CARD, VIEWPORT_ONCE, VIEWPORT_REPLAY } from '@/lib/motion';

interface AboutProps {
  publishedProjectsCount: number;
  publishedServicesCount: number;
}

function AnimatedCount({ target, inView }: { target: number; inView: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const duration = 650;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return <span>{value}</span>;
}

export function About({
  publishedProjectsCount,
  publishedServicesCount,
}: AboutProps) {
  const metricsRef = useRef<HTMLDivElement>(null);
  const metricsInView = useInView(metricsRef, VIEWPORT_ONCE);

  const metrics: Array<{ label: string; count?: number; suffix?: string; text?: string }> = [
    {
      count: publishedProjectsCount,
      suffix: '+',
      label: 'Developed Applications',
    },
    {
      text: ABOUT_CONTENT.yearLabel,
      label: ABOUT_CONTENT.degreeLabel,
    },
    {
      count: publishedServicesCount,
      label: 'Core Services',
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-28 relative overflow-hidden bg-background pt-12 md:pt-16 pb-14 md:pb-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]"
    >
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 items-center">
        {/* Left Bio + Factual Metrics matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="order-2 lg:order-1 flex flex-col justify-center gap-6 md:gap-8"
        >
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPLAY}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className="text-3xl md:text-5xl font-bold text-primary mb-3 md:mb-4"
            >
              {ABOUT_CONTENT.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REPLAY}
              transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
              className="text-base md:text-lg leading-relaxed tracking-wide text-foreground/70 max-w-2xl"
            >
              {ABOUT_CONTENT.text}
            </motion.p>
          </div>

          {/* Factual-only metric cards matching reference */}
          <div ref={metricsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="rounded-2xl border border-border/70 bg-card/70 px-4 py-4 backdrop-blur transition-colors hover:border-primary/50"
              >
                <p className="text-2xl font-black text-foreground tabular-nums">
                  {typeof metric.count === 'number' ? (
                    <>
                      <AnimatedCount target={metric.count} inView={metricsInView} />
                      {metric.suffix}
                    </>
                  ) : (
                    metric.text
                  )}
                </p>
                <p className="mt-1 text-sm text-foreground/65">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Showcase Visual Card matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CARD}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-1 lg:order-2 relative"
        >
          <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] md:rounded-[48px] border border-border/70 bg-card/70 p-5 sm:p-6 md:p-8 shadow-sm">
            {/* Subtle ambient ring matching reference motion */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-skyaccent/10 blur-3xl will-change-transform"
            />

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-x-auto rounded-2xl border border-border/80 bg-background/80 p-4 sm:p-5 font-mono text-[11px] sm:text-xs md:text-sm space-y-2 will-change-transform"
            >
              <div className="flex items-center gap-1.5 pb-2 border-b border-border/60">
                <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
                <span className="ml-2 text-[10px] text-muted-foreground">developer.ts</span>
              </div>
              <p className="text-muted-foreground">
                <span className="text-primary dark:text-skyaccent">const</span> developer = {'{'}
              </p>
              <p className="pl-4 text-foreground/90">
                name: <span className="text-primary dark:text-skyaccent">"{ABOUT_CONTENT.name}"</span>,
              </p>
              <p className="pl-4 text-foreground/90">
                role: <span className="text-primary dark:text-skyaccent">"{ABOUT_CONTENT.roleLabel}"</span>,
              </p>
              <p className="pl-4 text-foreground/90">
                focus: <span className="text-primary dark:text-skyaccent">"{ABOUT_CONTENT.focusLabel}"</span>,
              </p>
              <p className="pl-4 text-foreground/90">
                stack: [
                {ABOUT_CONTENT.stack.map((tech, idx) => (
                  <span key={tech}>
                    <span className="text-primary dark:text-skyaccent">"{tech}"</span>
                    {idx < ABOUT_CONTENT.stack.length - 1 ? ', ' : ''}
                  </span>
                ))}
                ]
              </p>
              <p className="text-muted-foreground">{'};'}</p>
            </motion.div>

            <div className="relative mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-2.5 text-center">
              {[
                { icon: Code2, label: 'Frontend Development' },
                { icon: Layers, label: 'Full Stack Development' },
                { icon: Palette, label: 'UI/UX Design' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CARD}
                    transition={{ duration: 0.4, delay: 0.15 + idx * 0.06, ease: 'easeOut' }}
                    className="rounded-2xl border border-border bg-background/60 p-2.5 sm:p-3 transition-colors hover:border-primary/50"
                  >
                    <Icon className="mx-auto h-4 w-4 text-primary" />
                    <p className="mt-1.5 text-[11px] font-medium text-foreground/85">
                      {item.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
