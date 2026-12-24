import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { VIEWPORT_REPLAY } from '@/lib/motion';

interface HeadingRevealProps {
  heading: ReactNode;
  subtitle?: ReactNode;
  className?: string;
  headingClassName?: string;
  subtitleClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  delayOffset?: number;
}

/**
 * Reference-matched staggered section heading + subtitle reveal.
 * Animates the heading first (y: 24 -> 0, 0.55s easeOut), followed by
 * the supporting subtitle (y: 16 -> 0, 0.5s easeOut, +0.12s delay).
 * Uses VIEWPORT_REPLAY so reveals replay every time text re-enters the viewport.
 */
export function HeadingReveal({
  heading,
  subtitle,
  className = '',
  headingClassName = '',
  subtitleClassName = '',
  as = 'h2',
  delayOffset = 0,
}: HeadingRevealProps) {
  const HeadingTag = as === 'h1' ? motion.h1 : as === 'h3' ? motion.h3 : motion.h2;

  return (
    <div className={className}>
      <HeadingTag
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_REPLAY}
        transition={{ duration: 0.55, delay: delayOffset, ease: 'easeOut' }}
        className={headingClassName}
      >
        {heading}
      </HeadingTag>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REPLAY}
          transition={{ duration: 0.5, delay: delayOffset + 0.12, ease: 'easeOut' }}
          className={subtitleClassName}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
