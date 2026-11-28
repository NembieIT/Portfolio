import type { ProjectDto } from '@shared/index';
import { useRef } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext';
import GalleryRail from './GalleryRail';
import MagneticLink from './MagneticLink';
import ProjectStory from './ProjectStory';
import ShowcaseIntro from './ShowcaseIntro';
import { useShowcaseMotion } from './useShowcaseMotion';

type ShowcaseSectionProps = {
  projects: readonly ProjectDto[];
  status: 'loading' | 'ready';
  showViewAll?: boolean;
  headingLevel?: 1 | 2;
};

export default function ShowcaseSection({
  projects,
  status,
  showViewAll = true,
  headingLevel = 2,
}: ShowcaseSectionProps) {
  const { messages } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  useShowcaseMotion(sectionRef, status === 'ready');

  if (status === 'loading') return <ShowcaseSkeleton />;

  const [featured, ...gallery] = projects;

  return (
    <section
      ref={sectionRef}
      id="selected-works"
      aria-labelledby="showcase-heading"
      className="relative z-10 overflow-hidden border-t border-black/10 bg-background px-margin-desktop py-stack-xl"
    >
      <span
        aria-hidden="true"
        data-showcase-parallax="0.03"
        className="showcase-glow pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-85"
      />
      <div className="relative mx-auto flex max-w-container-max flex-col gap-stack-lg">
        <ShowcaseIntro count={projects.length} level={headingLevel} />
        {featured ? (
          <ProjectStory project={featured} index={0} total={projects.length} variant="featured" />
        ) : null}
        <GalleryRail projects={gallery} totalCount={projects.length} />
        {showViewAll ? (
          <div className="flex justify-start border-t border-black/10 pt-6">
            <MagneticLink
              to="/work"
              className="group inline-flex min-h-12 items-center gap-4 bg-primary px-8 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-primary transition-colors duration-300 hover:bg-primary/90"
            >
              {messages.showcase.viewAll}
              <span aria-hidden="true" className="material-symbols-outlined text-base">
                arrow_forward
              </span>
            </MagneticLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ShowcaseSkeleton() {
  const { messages } = useLanguage();

  return (
    <section
      role="status"
      aria-label={messages.workPage.kicker}
      className="relative z-10 px-margin-desktop py-stack-xl"
    >
      <div className="mx-auto flex max-w-container-max flex-col gap-gutter animate-pulse motion-reduce:animate-none">
        <div className="h-20 w-2/3 bg-surface-container/60" />
        <div className="aspect-[16/11] w-full bg-surface-container/60" />
        <div className="flex gap-gutter overflow-hidden">
          <div className="aspect-[4/5] w-[min(90vw,840px)] shrink-0 bg-surface-container/60" />
          <div className="aspect-[4/5] w-[min(90vw,840px)] shrink-0 bg-surface-container/60" />
        </div>
      </div>
    </section>
  );
}
