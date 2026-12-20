/**
 * LAB-AID Global Motion & Animation System
 *
 * Central configuration tokens for animation timing, easing curves,
 * stagger intervals, and micro-interaction transitions across all pages.
 */

export const MOTION = {
  // Timing tokens (in ms)
  duration: {
    micro: 200, // Fast hover, button press, border shifts
    interface: 300, // Dropdowns, pill tabs, modal fades
    standard: 700, // Default scroll reveal duration (20-30px lift)
    deliberate: 850, // Hero headlines, large cards, maps
    ambient: 1200, // Slow image zooms, background parallax
  },

  // Stagger intervals (in ms)
  stagger: {
    fast: 60, // Dense lists, small badges, category tags
    standard: 80, // Grid cards, features, pillars, products
    relaxed: 140, // Hero sequential elements (eyebrow -> title -> desc)
  },

  // Easing curves
  easing: {
    // Premium ultra-smooth decelerate curve (cubic-bezier)
    smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
    // Standard interface transition
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    // Snappy hover feedback
    springLike: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },

  // Parallax dampening factor
  parallax: {
    subtle: 0.08, // Hero backgrounds, glassware, instruments
    moderate: 0.15, // Decorative floating shapes
  },
} as const;

/**
 * Calculates a standard staggered delay for index-based lists
 */
export function getStaggerDelay(
  index: number,
  interval: number = MOTION.stagger.standard,
  initialOffset: number = 0,
): number {
  return initialOffset + index * interval;
}
