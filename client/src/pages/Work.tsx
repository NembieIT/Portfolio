import type { ProjectDto } from '@shared/index';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { prefersReducedMotion } from '../animations/motion';
import ShowcaseSection from '../components/editorial/showcase/ShowcaseSection';
import { useProjects } from '../hooks/useProjects';
import { useLanguage } from '../i18n/LanguageContext';

export default function Work() {
  const { messages } = useLanguage();
  const { state, reload } = useProjects();

  return (
    <div className="flex w-full flex-col gap-stack-lg bg-background py-stack-lg">
      {state.status === 'loading' ? (
        <WorkSkeleton />
      ) : (
        <>
          {state.source === 'fallback' ? (
            <div className="mx-[var(--spacing-margin-desktop)] flex flex-wrap items-center justify-between gap-4 border border-primary/40 bg-primary/5 px-5 py-4">
              <p className="font-body-md text-body-md text-on-surface-variant">
                {messages.workPage.fallbackNotice}
              </p>
              <button
                type="button"
                onClick={reload}
                className="min-h-11 border-b border-primary pb-1 font-label-sm text-label-sm uppercase tracking-[0.18em] text-primary transition-transform duration-300 hover:translate-x-1"
              >
                {messages.workPage.retryConnection}
              </button>
            </div>
          ) : null}
          <WorkIndex projects={state.projects} />
        </>
      )}
    </div>
  );
}

function WorkIndex({ projects }: { projects: readonly ProjectDto[] }) {
  const { messages } = useLanguage();
  const [filter, setFilter] = useState('all');
  const reduced = prefersReducedMotion();

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );
  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter, projects],
  );

  return (
    <div className="flex flex-col gap-stack-lg">
      <div className="flex flex-col gap-4 border-y border-black/10 bg-surface-container/60 px-margin-desktop py-5">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
          ◆ {messages.workPage.filterLabel}
        </span>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={messages.workPage.filterLabel}
        >
          {categories.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
                className={`relative inline-flex min-h-11 items-center border px-5 font-code-md text-code-md uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active
                    ? 'border-primary text-on-primary'
                    : 'border-black/15 bg-surface text-on-surface-variant hover:border-primary hover:text-primary'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-primary"
                  />
                ) : null}
                <span className="relative z-10">
                  {category === 'all' ? messages.workPage.filterAll : category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-stack-lg">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: reduced ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: 'easeOut' }}
          >
            <ShowcaseSection
              key="work-showcase"
              projects={visible}
              status="ready"
              showViewAll={false}
              headingLevel={1}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function WorkSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading projects"
      className="mx-[var(--spacing-margin-desktop)] flex flex-col gap-gutter animate-pulse motion-reduce:animate-none"
    >
      <div className="aspect-[16/10] w-full bg-surface-container" />
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        <div className="aspect-[4/3] bg-surface-container" />
        <div className="aspect-[4/3] bg-surface-container" />
      </div>
    </div>
  );
}
