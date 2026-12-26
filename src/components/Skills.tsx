import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import type { Skill } from '@/types/portfolio';

interface SkillsProps {
  skills: Skill[];
}

// Exact reference decode glyph set from nishchitha.com
const DECODE_GLYPHS = '!<>-_\\/[]{}—=+*^?#________';
const INK_EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Exact reference "ink" skill pill animation (Design Skills):
 * - Outer container stays statically visible (border-border bg-card).
 * - Ink bar (bg-primary/15) sweeps left-to-right (scaleX: 0 -> 1, originX: 0, 0.55s, [0.65, 0, 0.35, 1]).
 * - Text reveals (opacity: 0, x: -6 -> 1, 0) over 0.4s starting at delay + 0.3.
 * - Hover lifts only the text span upward (whileHover y: -3).
 * - Replays cleanly whenever the pill re-enters the viewport (amount: 0.6).
 */
function InkSkillPill({ name, delay }: { name: string; delay: number }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.6 }}
      className="relative inline-flex items-center overflow-hidden rounded-xl border border-border bg-card px-4 py-2.5 sm:px-5 sm:py-3 cursor-default"
    >
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1 },
        }}
        transition={{ duration: 0.55, delay, ease: INK_EASE }}
        style={{ originX: 0 }}
        className="absolute inset-0 bg-primary/15"
      />
      <motion.span
        variants={{
          hidden: { opacity: 0, x: -6 },
          visible: { opacity: 1, x: 0 },
        }}
        transition={{ duration: 0.4, delay: delay + 0.3 }}
        whileHover={{ y: -3 }}
        className="relative z-10 text-sm md:text-base font-medium text-foreground whitespace-nowrap"
      >
        {name}
      </motion.span>
    </motion.span>
  );
}

/**
 * Exact reference "decode" scramble pill animation (Tech Skills):
 * - Triggers once when pill reaches viewport amount: 0.6.
 * - 14-step scramble at 35ms ticks (~490ms) using exact reference glyph set.
 * - Entrance fades in and rises (opacity: 0 -> 1, y: 12 -> 0, 0.35s).
 * - Hover lifts pill (y: -3) and highlights border with our Electric Blue primary token.
 */
function DecodeSkillPill({ name, delay }: { name: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(() => name.replace(/[^\s]/g, '\u00a0'));

  useEffect(() => {
    if (!inView) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(name);
      return;
    }

    let step = 0;
    const totalSteps = 14;
    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        step += 1;
        const resolved = Math.floor((step / totalSteps) * name.length);
        setDisplay(
          name
            .split('')
            .map((ch, idx) => {
              if (ch === ' ') return ' ';
              if (idx < resolved) return ch;
              return DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)];
            })
            .join('')
        );

        if (step >= totalSteps) {
          window.clearInterval(intervalId);
          setDisplay(name);
        }
      }, 35);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [inView, name, delay]);

  return (
    <motion.span
      ref={ref}
      aria-label={name}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.6 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -3, borderColor: 'hsl(var(--primary))' }}
      className="inline-flex items-center rounded-xl border border-border bg-card px-4 py-2.5 sm:px-5 sm:py-3 text-sm md:text-base font-mono font-medium text-foreground shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default min-w-fit tabular-nums whitespace-nowrap"
    >
      <span aria-hidden="true">{display}</span>
    </motion.span>
  );
}

interface SkillGroupProps {
  heading: string;
  skills: Skill[];
  variant: 'ink' | 'decode';
  delayOffset?: number;
}

function SkillGroup({ heading, skills, variant, delayOffset = 0 }: SkillGroupProps) {
  return (
    <div className="flex-1 min-w-0">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.6 }}
        transition={{ duration: 0.5, delay: delayOffset }}
        className="flex flex-col items-start gap-3 mb-6"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">{heading}</h2>
      </motion.div>

      <div className="flex flex-wrap gap-2.5 sm:gap-3">
        {skills.map((skill, idx) =>
          variant === 'ink' ? (
            <InkSkillPill
              key={skill.id}
              name={skill.name}
              delay={delayOffset + 0.1 + idx * 0.05}
            />
          ) : (
            <DecodeSkillPill
              key={skill.id}
              name={skill.name}
              delay={delayOffset + 0.1 + idx * 0.06}
            />
          )
        )}
      </div>
    </div>
  );
}

export function Skills({ skills }: SkillsProps) {
  const published = skills.filter((s) => s.published);
  const designSkills = published.filter((s) => s.category === 'design');
  // Gracefully map legacy 'technical' DB rows to Tech Skills until 005 migration runs.
  const techSkills = published.filter(
    (s) => s.category === 'tech' || (s.category as string) === 'technical'
  );

  if (designSkills.length === 0 && techSkills.length === 0) return null;

  return (
    <section
      id="skills"
      className="py-10 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] bg-background"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-12 lg:gap-16">
          <SkillGroup
            heading="Design Skills"
            skills={designSkills}
            variant="ink"
            delayOffset={0}
          />
          <SkillGroup
            heading="Tech Skills"
            skills={techSkills}
            variant="decode"
            delayOffset={0.2}
          />
        </div>
      </div>
    </section>
  );
}
