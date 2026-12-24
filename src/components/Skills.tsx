import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { EASE_OUT, EASE_SWEEP, VIEWPORT_ONCE } from '@/lib/motion';
import type { Skill } from '@/types/portfolio';
import { HeadingReveal } from './TextReveal';

interface SkillsProps {
  skills: Skill[];
}

// Reference decode glyph set
const DECODE_GLYPHS = '—=+*^?#________';

/**
 * Exact reference "ink" skill pill animation:
 * - Outer container stays statically visible (border-border bg-card) with NO fade/slide.
 * - Ink bar (bg-primary/15) sweeps left-to-right (scaleX: 0 -> 1, originX: 0, 0.55s, [0.65, 0, 0.35, 1])
 *   and STAYS filled, staggered at t = 0.1 + index * 0.05.
 * - Label reveals (opacity: 0, x: -6 -> 1, 0) over 0.4s starting at t + 0.3.
 * - Hover nudges only the inner text span upward (whileHover y: -3).
 * - Triggers per pill at viewport amount: 0.6 (replays cleanly on re-entry, matches mobile & desktop).
 */
function InkSkillPill({ name, index }: { name: string; index: number }) {
  const t = 0.1 + index * 0.05;

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.6 }}
      className="relative inline-flex items-center overflow-hidden rounded-xl border border-border bg-card px-3.5 py-2 sm:px-5 sm:py-3 cursor-default"
    >
      {/* Ink fill layer */}
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1 },
        }}
        transition={{ duration: 0.55, delay: t, ease: EASE_SWEEP }}
        style={{ originX: 0 }}
        className="absolute inset-0 bg-primary/15"
      />
      {/* Text layer */}
      <motion.span
        variants={{
          hidden: { opacity: 0, x: -6 },
          visible: { opacity: 1, x: 0 },
        }}
        transition={{ duration: 0.4, delay: t + 0.3 }}
        whileHover={{ y: -3 }}
        className="relative z-10 inline-block whitespace-nowrap text-xs sm:text-sm md:text-base font-medium text-foreground"
      >
        {name}
      </motion.span>
    </motion.span>
  );
}

/**
 * Reference "decode" scramble pills (AI Tools):
 * - 14-step scramble at 35ms ticks (~490ms) from "—=+*^?#________"
 * - Entrance y: 12 -> 0 (0.35s), hover lifts -3px and re-scrambles smoothly.
 * - Triggered independently by its own column ref so mobile scrolls trigger it right on view.
 */
function DecodeSkillPill({
  name,
  index,
  trigger,
}: {
  name: string;
  index: number;
  trigger: boolean;
}) {
  const [display, setDisplay] = useState(name);
  const timerRef = useRef<number | null>(null);

  const runDecode = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(name);
      return;
    }

    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 0;
    const totalSteps = 14;

    timerRef.current = window.setInterval(() => {
      step += 1;
      const resolvedCount = Math.floor((step / totalSteps) * name.length);
      setDisplay(
        name
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '.') return ch;
            if (idx < resolvedCount) return name[idx];
            return DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)];
          })
          .join('')
      );

      if (step >= totalSteps) {
        setDisplay(name);
        if (timerRef.current) window.clearInterval(timerRef.current);
      }
    }, 35);
  }, [name]);

  useEffect(() => {
    if (!trigger) return;
    const delayMs = (0.1 + index * 0.06) * 1000;
    const timeout = window.setTimeout(runDecode, delayMs);
    return () => {
      window.clearTimeout(timeout);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [trigger, index, runDecode]);

  return (
    <motion.button
      type="button"
      onMouseEnter={runDecode}
      onClick={runDecode}
      initial={{ opacity: 0, y: 12 }}
      animate={trigger ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.35, delay: 0.1 + index * 0.06, ease: EASE_OUT }}
      whileHover={{ y: -3, transition: { duration: 0.18, ease: 'easeOut' } }}
      className="inline-flex items-center rounded-xl border border-border bg-card px-3.5 py-2 sm:px-5 sm:py-3 text-xs sm:text-sm md:text-base font-mono font-medium text-foreground shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary hover:shadow-md min-w-fit tabular-nums whitespace-nowrap"
    >
      {display}
    </motion.button>
  );
}

export function Skills({ skills }: SkillsProps) {
  const aiToolsRef = useRef<HTMLDivElement>(null);
  const aiToolsInView = useInView(aiToolsRef, VIEWPORT_ONCE);

  const technical = skills.filter((s) => s.published && s.category === 'technical');
  const aiTools = skills.filter((s) => s.published && s.category === 'ai_tools');

  if (technical.length === 0 && aiTools.length === 0) return null;

  return (
    <section
      id="skills"
      className="py-10 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px]"
    >
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row gap-10 md:gap-12">
        {/* Technical Skills — exact reference ink sweep */}
        <div className="flex-1 min-w-0">
          <HeadingReveal
            as="h3"
            heading="Technical Skills"
            subtitle="Core languages, frameworks, database, and deployment tools"
            className="mb-6"
            headingClassName="text-2xl md:text-3xl font-bold text-foreground"
            subtitleClassName="mt-2 text-sm text-muted-foreground"
          />
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {technical.map((skill, idx) => (
              <InkSkillPill key={skill.id} name={skill.name} index={idx} />
            ))}
          </div>
        </div>

        {/* AI Tools & Assisted Development — decode scramble */}
        <div ref={aiToolsRef} className="flex-1 min-w-0">
          <HeadingReveal
            as="h3"
            delayOffset={0.2}
            heading="AI Tools & Assisted Development"
            subtitle="Modern AI coding and productivity assistants I work with"
            className="mb-6"
            headingClassName="text-2xl md:text-3xl font-bold text-foreground"
            subtitleClassName="mt-2 text-sm text-muted-foreground"
          />
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {aiTools.map((skill, idx) => (
              <DecodeSkillPill
                key={skill.id}
                name={skill.name}
                index={idx}
                trigger={aiToolsInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
