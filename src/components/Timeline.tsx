import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { VIEWPORT_CARD, VIEWPORT_REPLAY } from '@/lib/motion';
import type { Education, Experience } from '@/types/portfolio';

interface TimelineProps {
  experience: Experience[];
  education: Education[];
}

export function Timeline({ experience, education }: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const publishedExp = experience.filter((e) => e.published);
  const publishedEdu = education.filter((e) => e.published);

  if (publishedExp.length === 0 && publishedEdu.length === 0) return null;

  const formatRange = (start?: string | null, end?: string | null): string | null => {
    const s = start?.trim();
    const e = end?.trim();
    if (s && e) return `${s} — ${e}`;
    if (s) return `${s} — Present`;
    if (e) return e;
    return null;
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-accent py-10 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row gap-10 md:gap-16">
        {/* Experience column */}
        <div className="flex-1 min-w-0">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPLAY}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-2xl md:text-3xl font-bold text-foreground mb-6 sm:mb-8"
          >
            Experience
          </motion.h2>

          <div className="relative pl-6 sm:pl-8">
            {/* Base line */}
            <div className="absolute left-[5px] sm:left-[7px] top-2 bottom-2 w-[2px] bg-primary/20" />
            {/* Scroll-animated highlight line */}
            <motion.div
              style={{ scaleY: lineScale, originY: 0 }}
              className="absolute left-[5px] sm:left-[7px] top-2 bottom-2 w-[2px] bg-primary"
            />

            <div className="space-y-8 sm:space-y-10">
              {publishedExp.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -24, scale: 0.98 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={VIEWPORT_CARD}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: 'easeOut' }}
                  className="relative"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={VIEWPORT_CARD}
                    transition={{ type: 'spring', stiffness: 400, damping: 15, delay: idx * 0.15 + 0.2 }}
                    className="absolute -left-6 sm:-left-8 top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-4 border-background bg-primary"
                  />
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="rounded-[20px] sm:rounded-[24px] md:rounded-[32px] border border-border bg-card p-5 sm:p-6 md:p-8 transition-colors duration-200 hover:border-primary/50"
                  >
                    {formatRange(item.start_date, item.end_date) && (
                      <p className="text-sm font-medium text-primary mb-1">
                        {formatRange(item.start_date, item.end_date)}
                      </p>
                    )}
                    <h4 className="text-lg md:text-xl font-bold text-foreground">
                      {item.role}
                    </h4>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education column */}
        <div className="flex-1 min-w-0">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REPLAY}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-2xl md:text-3xl font-bold text-foreground mb-6 sm:mb-8"
          >
            Education
          </motion.h2>

          <div className="relative pl-6 sm:pl-8">
            <div className="absolute left-[5px] sm:left-[7px] top-2 bottom-2 w-[2px] bg-primary/20" />
            <motion.div
              style={{ scaleY: lineScale, originY: 0 }}
              className="absolute left-[5px] sm:left-[7px] top-2 bottom-2 w-[2px] bg-primary"
            />

            <div className="space-y-8 sm:space-y-10">
              {publishedEdu.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -24, scale: 0.98 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={VIEWPORT_CARD}
                  transition={{ duration: 0.5, delay: idx * 0.15, ease: 'easeOut' }}
                  className="relative"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={VIEWPORT_CARD}
                    transition={{ type: 'spring', stiffness: 400, damping: 15, delay: idx * 0.15 + 0.2 }}
                    className="absolute -left-6 sm:-left-8 top-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border-4 border-background bg-primary"
                  />
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="rounded-[20px] sm:rounded-[24px] md:rounded-[32px] border border-border bg-card p-5 sm:p-6 md:p-8 transition-colors duration-200 hover:border-primary/50"
                  >
                    {formatRange(item.start_year, item.end_year) && (
                      <p className="text-sm font-medium text-primary mb-1">
                        {formatRange(item.start_year, item.end_year)}
                      </p>
                    )}
                    <h4 className="text-lg md:text-xl font-bold text-foreground">
                      {item.degree}
                      {item.field_of_study ? ` — ${item.field_of_study}` : ''}
                    </h4>
                    <p className="text-foreground/70 mb-2">
                      {item.institution}
                    </p>
                    {item.description && (
                      <p className="text-sm leading-relaxed text-foreground/60">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
