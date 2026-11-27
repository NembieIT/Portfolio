import { useLayoutEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger } from '../../../animations/gsap';
import { RAIL_PIN_QUERY } from '../../../animations/motion';
import { useMediaQuery } from '../../../animations/useMediaQuery';

export function useHorizontalRail(
  pinRef: RefObject<HTMLDivElement | null>,
  trackRef: RefObject<HTMLDivElement | null>,
  progressRef: RefObject<HTMLSpanElement | null>,
  itemCount: number,
): boolean {
  const canPin = useMediaQuery(RAIL_PIN_QUERY);
  const pinned = canPin && itemCount > 1;

  useLayoutEffect(() => {
    if (!pinned) return undefined;

    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return undefined;

    const setProgress = (value: number) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
      }
    };

    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top+=80',
          end: () => `+=${distance() + Math.min(window.innerHeight * 0.35, 320)}`,
          pin: true,
          pinSpacing: 'padding',
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
          onLeave: () => setProgress(1),
          onLeaveBack: () => setProgress(0),
        },
      });
    }, pin);

    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    const frame = window.requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      context.revert();
      setProgress(0);
    };
  }, [pinned, pinRef, trackRef, progressRef]);

  return pinned;
}
