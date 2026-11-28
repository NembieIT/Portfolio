import type { ProjectDto } from '@shared/index';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../animations/gsap';
import { prefersReducedMotion } from '../../animations/motion';
import { useLanguage } from '../../i18n/LanguageContext';
import { getProjectCopy } from '../work/projectCopy';
import { resolveProjectImage } from '../work/projectImages';
import ProjectLinks from './ProjectLinks';

type HorizontalProjectsProps = {
  projects: readonly ProjectDto[];
  kicker: string;
  title: string;
  hint: string;
};

export default function HorizontalProjects({
  projects,
  kicker,
  title,
  hint,
}: HorizontalProjectsProps) {
  const { locale, messages } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
    );
    const update = () => setPinned(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    if (!pinned || prefersReducedMotion() || projects.length === 0) return undefined;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return undefined;

    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top 5rem',
          end: () => `+=${distance() + window.innerHeight * 0.4}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(frame);
      context.revert();
    };
  }, [pinned, projects.length]);

  const cards = projects.length > 0 ? projects : EMPTY_PROJECTS;

  return (
    <section ref={sectionRef} className="relative z-10 border-t border-black/10 py-stack-lg">
      <div className="mx-auto max-w-container-max px-margin-desktop">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
          {kicker}
        </span>
        <h2 className="mt-6 font-editorial text-[clamp(2.5rem,6vw,5rem)] leading-[0.94] text-on-background">
          {title}
        </h2>
        <p className="mt-4 max-w-xl font-body-md text-body-md text-on-surface-variant">{hint}</p>
      </div>

      <div
        ref={pinRef}
        className={`relative mt-10 ${pinned ? 'h-[calc(100vh-5rem)] min-h-[600px]' : ''}`}
      >
        <div className={`h-full ${pinned ? 'overflow-hidden' : 'overflow-x-auto'}`}>
          <div
            ref={trackRef}
            className={`flex w-max gap-gutter px-margin-desktop will-change-transform ${
              pinned ? 'h-full items-center' : 'items-start pb-6'
            }`}
          >
            {cards.map((project, index) => {
              const copy = project ? getProjectCopy(project, locale) : null;
              const number = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={project?.id ?? number}
                  className="group relative flex h-[62vh] min-h-[400px] w-[78vw] max-w-[520px] shrink-0 snap-center flex-col justify-end border border-black/15 bg-surface-container p-6 shadow-md"
                >
                  {project ? (
                    <img
                      src={resolveProjectImage(project.title, project.imageUrl)}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-surface-container/80 animate-pulse motion-reduce:animate-none"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/15" />
                  <div className="relative flex flex-col gap-3">
                    <div className="flex items-center justify-between font-code-md text-code-md uppercase tracking-[0.18em] text-primary">
                      <span>#{number}</span>
                      <span>{project?.category ?? '—'}</span>
                    </div>
                    <h3 className="font-editorial text-[clamp(2rem,4vw,3.25rem)] leading-none text-on-background">
                      {copy?.title ?? '—'}
                    </h3>
                    <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
                      {copy?.description ?? messages.workPage.description}
                    </p>
                    {project ? <ProjectLinks project={project} /> : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const EMPTY_PROJECTS: ReadonlyArray<ProjectDto | undefined> = [undefined, undefined, undefined];
