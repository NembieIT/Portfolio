import type { ProjectDto } from '@shared/index';
import { useRef, type UIEvent } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';
import ProjectStory from './ProjectStory';
import { useHorizontalRail } from './useHorizontalRail';

export default function GalleryRail({
  projects,
  totalCount,
}: {
  projects: readonly ProjectDto[];
  totalCount?: number;
}) {
  const { messages } = useLanguage();
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pinned = useHorizontalRail(pinRef, trackRef, progressRef, projects.length);

  if (projects.length === 0) return null;

  const handleNativeScroll = (event: UIEvent<HTMLDivElement>) => {
    if (pinned || !progressRef.current) return;
    const rail = event.currentTarget;
    const max = rail.scrollWidth - rail.clientWidth;
    const progress = max > 0 ? rail.scrollLeft / max : 0;
    progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-4">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
          {messages.showcase.galleryLabel}
        </span>
        <span className="font-code-md text-code-md uppercase tracking-[0.18em] text-on-surface-variant">
          {messages.showcase.slideHint}
        </span>
      </div>
      <span aria-hidden="true" className="block h-[2px] w-full bg-black/10">
        <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-primary" />
      </span>
      <div
        ref={pinRef}
        role={pinned ? undefined : 'region'}
        aria-label={pinned ? undefined : messages.showcase.galleryLabel}
        tabIndex={pinned ? undefined : 0}
        onScroll={pinned ? undefined : handleNativeScroll}
        className={
          pinned
            ? 'relative h-[min(78vh,720px)] min-h-[480px] w-full overflow-hidden'
            : 'showcase-rail -mx-[var(--spacing-margin-desktop)] overflow-x-auto px-margin-desktop pb-6'
        }
      >
        <div
          ref={trackRef}
          className={`flex w-max gap-gutter px-margin-desktop ${
            pinned
              ? 'h-full items-center will-change-transform'
              : 'snap-x snap-mandatory items-start'
          }`}
        >
          {projects.map((project, index) => (
            <ProjectStory
              key={project.id}
              project={project}
              index={index + 1}
              total={totalCount ?? projects.length + 1}
              variant="gallery"
              reverse={index % 2 === 1}
              compact={pinned}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
