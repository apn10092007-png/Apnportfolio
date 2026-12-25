/**
 * Shared animation timings and easings inspired by the reference site.
 * All motion uses GPU-composited properties (transform, opacity).
 */
export const EASE_OUT = [0.25, 0.1, 0.35, 1] as const;
export const EASE_SNAP = [0.4, 0, 0.1, 1] as const;
export const EASE_SWEEP = [0.65, 0, 0.35, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const;

/**
 * Used strictly for scroll-triggered text reveals (headings, subtitles, paragraphs).
 * - once: false replays cleanly in both scroll directions (down and back up).
 * - amount: 'some' prevents tall/narrow mobile text from getting stuck invisible.
 * - margin adds a 24px buffer to prevent flickering near the viewport boundary.
 */
export const VIEWPORT_REPLAY = {
  once: false,
  amount: 'some',
  margin: '-24px 0px -24px 0px',
} as const;

/**
 * Shared preset for scroll-triggered card reveals matching nishchitha.com:
 * - once: false replays smoothly in both scroll directions without jumping.
 * - amount: 'some' guarantees tall cards on small mobile screens never stay hidden.
 * - margin adds a 32px hysteresis buffer to avoid flickering near the viewport edge.
 */
export const VIEWPORT_CARD = {
  once: false,
  amount: 'some',
  margin: '-32px 0px -32px 0px',
} as const;
