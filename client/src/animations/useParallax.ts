import { useLayoutEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger } from './gsap';
import { ENHANCED_MOTION_QUERY } from './motion';
import { useMediaQuery } from './useMediaQuery';

export function useParallax(scope: RefObject<HTMLElement | null>): void {
  const enhanced = useMediaQuery(ENHANCED_MOTION_QUERY);

  useLayoutEffect(() => {
    if (!enhanced) return undefined;

    const root = scope.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>('[data-parallax]');

      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallax ?? 0.1);
        const trigger = layer.closest('section') ?? layer;

        gsap.fromTo(
          layer,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }, root);

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(frame);
      context.revert();
    };
  }, [scope, enhanced]);
}
