import type { ProjectDto } from '@shared/index';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { getProjectDetailContent } from '../../data/projectDetails';
import { useLanguage } from '../../i18n/LanguageContext';
import { useProjectDetail } from '../../ui/ProjectDetailContext';
import { getProjectCopy } from './projectCopy';
import { resolveProjectImage } from './projectImages';

type DetailTab = 'overview' | 'process';

export default function ProjectDetailModal() {
  const { activeProject, closeProjectDetail } = useProjectDetail();

  return (
    <AnimatePresence>
      {activeProject ? (
        <ProjectDetailDialog
          key={activeProject.id}
          project={activeProject}
          onClose={closeProjectDetail}
        />
      ) : null}
    </AnimatePresence>
  );
}

function ProjectDetailDialog({ project, onClose }: { project: ProjectDto; onClose: () => void }) {
  const { locale, messages } = useLanguage();
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<DetailTab>('overview');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const { title, description } = getProjectCopy(project, locale);
  const details = getProjectDetailContent(project, locale, description);
  const imageSrc = resolveProjectImage(project.title, project.imageUrl);
  const stackItems = project.tech
    .split('•')
    .map((item) => item.trim())
    .filter(Boolean);

  useEffect(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={messages.projectModal.closeLabel}
        onClick={onClose}
        className="absolute inset-0 bg-[#1A1008]/65 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <motion.div
        data-lenis-prevent
        initial={reduced ? false : { opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-black/15 bg-background text-on-background shadow-2xl"
      >
        {/* Top Deep Lacquer Header Banner */}
        <div className="relative flex items-start justify-between gap-4 border-b border-black/10 bg-[#6E1A17] px-6 py-5 text-[#F5EDE0] sm:px-8">
          <div className="flex flex-col gap-1.5 min-w-0">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.22em] text-[#E3C36B]">
              ◆ {project.category}
            </span>
            <h2
              id="project-detail-title"
              className="font-editorial text-[clamp(1.75rem,4vw,2.75rem)] leading-tight text-[#F5EDE0]"
            >
              {title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={messages.projectModal.closeLabel}
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E3C36B]/45 bg-[#271712]/30 text-[#F5EDE0] transition-colors duration-200 hover:border-[#E3C36B] hover:bg-[#E3C36B] hover:text-[#271712]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-8">
            {/* Cover Image with Ornament Corners */}
            <div className="ornament-corners relative">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-black/15 bg-surface-container shadow-md">
                <img
                  src={imageSrc}
                  alt={project.alt}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1008]/75 via-[#1A1008]/20 to-transparent px-5 pb-4 pt-10">
                  <p className="font-label-sm text-label-sm tracking-wide text-[#FDFAF5]">
                    {project.alt}
                  </p>
                </div>
              </div>
            </div>

            {/* Segmented Case-Study Switcher (huynguyentony-inspired) */}
            <div
              role="tablist"
              aria-label={title}
              className="inline-flex w-fit flex-wrap gap-2 rounded-full border border-black/15 bg-surface-container p-1.5"
            >
              {(
                [
                  { id: 'overview', label: messages.projectModal.overviewTab },
                  { id: 'process', label: messages.projectModal.processTab },
                ] as const
              ).map(({ id, label }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setTab(id)}
                    className={`relative inline-flex min-h-10 items-center gap-2 rounded-full px-5 font-label-sm text-label-sm uppercase tracking-[0.16em] transition-colors duration-200 ${
                      active ? 'text-[#F5EDE0]' : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="project-detail-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    ) : null}
                    <span className="relative z-10 text-[10px]">{active ? '◆' : '◇'}</span>
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait" initial={false}>
              {tab === 'overview' ? (
                <motion.div
                  key="overview"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0 : 0.22 }}
                  className="grid grid-cols-1 gap-8 md:grid-cols-12"
                >
                  <div className="flex flex-col gap-6 md:col-span-7">
                    <p className="font-body-lg text-body-lg leading-relaxed text-on-surface">
                      {details.summary}
                    </p>

                    <div className="border-t border-black/10 pt-5">
                      <h3 className="mb-4 font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary">
                        ◆ {messages.projectModal.highlightsLabel}
                      </h3>
                      <ul className="flex flex-col gap-3">
                        {details.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 text-[10px] text-secondary"
                            >
                              ◆
                            </span>
                            <span className="font-body-md text-body-md text-on-surface-variant">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Sticky-style Metadata Card */}
                  <aside className="flex flex-col gap-5 border border-black/10 bg-surface p-5 md:col-span-5">
                    <div className="h-[3px] w-12 bg-primary" aria-hidden="true" />
                    <div>
                      <span className="block font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                        {messages.showcase.roleLabel}
                      </span>
                      <p className="mt-1 font-editorial text-headline-md text-primary">
                        {project.category}
                      </p>
                    </div>

                    <div className="border-t border-black/10 pt-4">
                      <span className="block font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                        {messages.projectModal.focusLabel}
                      </span>
                      <p className="mt-2 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                        {details.focus}
                      </p>
                    </div>

                    <div className="border-t border-black/10 pt-4">
                      <span className="mb-3 block font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                        {messages.projectModal.architectureLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {stackItems.map((item) => (
                          <span
                            key={item}
                            className="border border-secondary/35 bg-surface-container-low px-2.5 py-1 font-code-md text-code-md text-on-surface"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </aside>
                </motion.div>
              ) : (
                <motion.div
                  key="process"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0 : 0.22 }}
                  className="relative flex flex-col gap-6 pl-4 sm:pl-6"
                >
                  {/* Vertical Antique-Gold Timeline Line */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-[1.6rem] top-4 w-px bg-secondary/45 sm:left-[2.1rem]"
                  />
                  {details.process.map((item) => (
                    <div key={item.step} className="relative flex items-start gap-5 sm:gap-6">
                      {/* Diamond 45-deg Node */}
                      <div className="relative z-10 mt-1 flex h-9 w-9 shrink-0 rotate-45 items-center justify-center bg-[#6E1A17] text-[#E3C36B] shadow-sm">
                        <span className="-rotate-45 font-code-md text-xs font-semibold">
                          {item.step}
                        </span>
                      </div>
                      <div className="flex-1 border border-black/10 bg-surface p-5">
                        <h3 className="font-editorial text-xl font-semibold text-on-surface">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-body-md text-body-md leading-relaxed text-on-surface-variant">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-surface-container px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-black/20 bg-surface px-5 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              <span className="material-symbols-outlined text-base">code</span>
              {messages.workCard.viewGithub}
            </a>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-primary transition-colors duration-200 hover:bg-[#7A2518]"
              >
                <span className="material-symbols-outlined text-base">open_in_new</span>
                {messages.workCard.viewDemo}
              </a>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-11 border border-outline-variant px-5 font-label-sm text-label-sm uppercase tracking-[0.16em] text-on-surface-variant transition-colors duration-200 hover:border-on-surface hover:text-on-surface"
          >
            {messages.aboutPage.closeImage}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
