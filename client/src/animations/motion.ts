export const EASE_OUT_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** Scroll-driven effects only on tablet/desktop with motion enabled. */
export const ENHANCED_MOTION_QUERY =
  '(min-width: 768px) and (prefers-reduced-motion: no-preference)';

/** Pointer-driven effects (tilt, magnetic links) need a real cursor. */
export const FINE_POINTER_MOTION_QUERY =
  '(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/** Pinned horizontal gallery — wide viewports only. */
export const RAIL_PIN_QUERY = '(min-width: 1280px) and (prefers-reduced-motion: no-preference)';

/** Pinned chaptered story — desktop only, native scroll on smaller screens. */
export const STORY_PIN_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
