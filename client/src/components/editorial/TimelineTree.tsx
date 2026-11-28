import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../animations/motion';

export type TimelineStage = {
  period: string;
  title: string;
  text: string;
};

type TimelineTreeProps = {
  stages: readonly TimelineStage[];
  images: ReadonlyArray<string | undefined>;
  viewImageLabel: string;
  onOpenImage: (index: number) => void;
};

/**
 * The original About "tree" timeline: a central spine with alternating
 * 3D-revealing nodes. Kept structurally identical to the classic design.
 */
export default function TimelineTree({
  stages,
  images,
  viewImageLabel,
  onOpenImage,
}: TimelineTreeProps) {
  return (
    <div className="relative">
      <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-gradient-to-b from-primary/65 via-secondary/45 to-transparent" />
      <div className="md:hidden absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/65 via-secondary/45 to-transparent" />
      <div className="flex flex-col gap-12 md:gap-16">
        {stages.map((stage, index) => (
          <TimelineItem
            key={stage.title}
            stage={stage}
            index={index}
            image={images[index]}
            viewImageLabel={viewImageLabel}
            onOpenImage={() => onOpenImage(index)}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineItem({
  stage,
  index,
  image,
  viewImageLabel,
  onOpenImage,
}: {
  stage: TimelineStage;
  index: number;
  image?: string;
  viewImageLabel: string;
  onOpenImage: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative items-center md:grid md:grid-cols-2 md:gap-gutter">
      {/* Diamond Node (huynguyentony-inspired) */}
      <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 z-10">
        <div
          className={`w-3.5 h-3.5 rotate-45 border-2 bg-background transition-all duration-700 motion-reduce:transition-none ${
            visible
              ? 'border-primary bg-primary scale-100 shadow-[0_0_16px_rgba(155,58,42,0.4)]'
              : 'border-black/25 scale-50'
          }`}
        />
      </div>

      {/* Card */}
      <div
        className={`ml-12 md:ml-0 [perspective:1200px] ${
          isLeft ? 'md:col-start-1' : 'md:col-start-2'
        }`}
      >
        <div
          className={`group relative overflow-hidden transition-all duration-1000 ease-out motion-reduce:transition-none ${
            visible
              ? 'opacity-100 translate-y-0 [transform:rotateX(0deg)]'
              : 'opacity-0 translate-y-10 [transform:rotateX(18deg)]'
          } bg-surface/90 backdrop-blur-md border border-black/10 rounded-xl p-8 shadow-sm hover:border-primary/40 hover:shadow-xl hover:-translate-y-1`}
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-[3px] w-12 bg-primary transition-all duration-300 group-hover:w-20"
          />
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">
            {stage.period}
          </span>
          <h3 className="font-editorial text-headline-md text-on-background leading-tight mt-3">
            {stage.title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-3">
            {stage.text}
          </p>
          {image ? (
            <button
              type="button"
              aria-label={`${stage.title} — ${viewImageLabel}`}
              onClick={onOpenImage}
              className="group/img relative mt-6 w-full rounded-lg overflow-hidden border border-black/10 transition-colors duration-500 cursor-zoom-in text-left"
            >
              <img
                src={image}
                alt=""
                loading="lazy"
                className="w-full max-h-72 object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#1A1008]/35 opacity-0 group-hover/img:opacity-100 group-focus-visible/img:opacity-100 transition-opacity duration-300">
                <span className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-xl">
                  <span className="material-symbols-outlined text-[24px]">zoom_in</span>
                </span>
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
