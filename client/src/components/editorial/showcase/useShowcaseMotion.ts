import { useLayoutEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger } from '../../../animations/gsap';
import { ENHANCED_MOTION_QUERY } from '../../../animations/motion';
import { useMediaQuery } from '../../../animations/useMediaQuery';

export function useShowcaseMotion(scope: RefObject<HTMLElement | null>, active = true): void {
  const enhanced = useMediaQuery(ENHANCED_MOTION_QUERY);

  useLayoutEffect(() => {
    if (!active || !enhanced) return undefined;

    const root = scope.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-showcase-parallax]').forEach((layer) => {
        const speed = Number(layer.dataset.showcaseParallax ?? 0.05);
        const trigger = layer.closest('article') ?? layer;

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

      gsap.utils.toArray<HTMLElement>('[data-showcase-reveal]').forEach((mask) => {
        gsap.fromTo(
          mask,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mask,
              start: 'top 88%',
              once: true,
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
  }, [scope, active, enhanced]);
}
