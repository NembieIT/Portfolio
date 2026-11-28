import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../../animations/gsap';
import { STORY_PIN_QUERY, prefersReducedMotion } from '../../animations/motion';
import { useMediaQuery } from '../../animations/useMediaQuery';

const InteractivePortrait = lazy(() => import('../three/InteractivePortrait'));
const ScrollCue = lazy(() => import('./ScrollCue'));

export type StoryStage = {
  period: string;
  title: string;
  text: string;
};

type MorphingStoryProps = {
  stages: readonly StoryStage[];
  kicker: string;
  hint: string;
  portraitSrc: string;
  portraitAlt: string;
};

export default function MorphingStory({
  stages,
  kicker,
  hint,
  portraitSrc,
  portraitAlt,
}: MorphingStoryProps) {
  const enhanced = useMediaQuery(STORY_PIN_QUERY);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!enhanced || stages.length === 0) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 5rem',
      end: () => `+=${window.innerHeight * (stages.length + 0.5)}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self: ScrollTrigger) => {
        progressRef.current = self.progress;
        const next = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      },
    });
    triggerRef.current = trigger;

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(frame);
      trigger.kill();
      triggerRef.current = null;
    };
  }, [enhanced, stages.length]);

  if (!enhanced || stages.length === 0) {
    return (
      <section className="relative z-10 border-y border-black/10 px-margin-desktop py-stack-lg">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {kicker}
            </span>
            {stages.map((stage) => (
              <article
                key={stage.title}
                className="flex flex-col gap-2 border-t border-black/10 pt-5"
              >
                <span className="font-code-md text-code-md uppercase tracking-[0.18em] text-primary">
                  {stage.period}
                </span>
                <h2 className="font-editorial text-headline-lg text-headline-lg text-on-background">
                  {stage.title}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">{stage.text}</p>
              </article>
            ))}
          </div>
          <img
            src={portraitSrc}
            alt={portraitAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full border border-black/10 object-cover lg:col-span-5"
          />
        </div>
      </section>
    );
  }

  const stage = stages[active];
  if (!stage) return null;

  const goTo = (index: number) => {
    const trigger = triggerRef.current;
    activeRef.current = index;
    setActive(index);
    progressRef.current = index / stages.length;

    if (!trigger) return;
    const target = trigger.start + ((index + 0.5) / stages.length) * (trigger.end - trigger.start);
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-[calc(100vh-5rem)] overflow-hidden border-y border-black/10 bg-background"
    >
      <div className="mx-auto grid h-[calc(100vh-5rem)] min-h-[640px] max-w-container-max grid-cols-1 items-center gap-gutter px-margin-desktop py-16 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
            {kicker}
          </span>

          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={stage.title}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 1.02 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col gap-5"
              >
                <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">
                  {stage.period}
                </span>
                <h2 className="font-editorial text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.02em] text-on-background">
                  {stage.title}
                </h2>
                <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
                  {stage.text}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="flex max-w-md items-center gap-2" aria-label={kicker}>
            {stages.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={item.title}
                aria-current={index === active ? 'step' : undefined}
                onClick={() => goTo(index)}
                className="relative h-2 min-w-11 flex-1 border border-black/20"
              >
                {index === active ? (
                  <motion.span
                    layoutId="story-marker"
                    className="absolute inset-0 bg-primary"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Suspense
              fallback={
                <span aria-hidden="true" className="font-code-md text-code-md text-primary">
                  ↓
                </span>
              }
            >
              <ScrollCue />
            </Suspense>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
              {hint}
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div aria-hidden="true" className="absolute -inset-4 rotate-2 border border-secondary/35" />
          <Suspense
            fallback={
              <img
                src={portraitSrc}
                alt={portraitAlt}
                className="relative aspect-[4/5] w-full border border-black/15 object-cover"
              />
            }
          >
            <InteractivePortrait
              src={portraitSrc}
              alt={portraitAlt}
              progressRef={progressRef}
              className="relative border border-black/15"
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
