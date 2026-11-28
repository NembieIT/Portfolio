import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../i18n/LanguageContext';
import { useProjectDetail } from '../../ui/ProjectDetailContext';
import { getProjectCopy } from '../work/projectCopy';

export default function ProjectLinks({ project }: { project: ProjectDto }) {
  const { locale, messages } = useLanguage();
  const { openProjectDetail } = useProjectDetail();
  const { title } = getProjectCopy(project, locale);

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={() => openProjectDetail(project)}
        className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7A2518]"
        aria-label={`${messages.workCard.viewDetails} — ${title}`}
      >
        <span className="material-symbols-outlined text-base">article</span>
        {messages.workCard.viewDetails}
      </button>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 border border-black/20 px-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-background transition-colors duration-300 hover:border-primary hover:bg-primary/5 hover:text-primary"
        aria-label={`${messages.workCard.viewGithub} — ${title}`}
      >
        <span className="material-symbols-outlined text-base">code</span>
        {messages.workCard.viewGithub}
      </a>
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 border border-secondary/60 px-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-secondary transition-colors duration-300 hover:border-primary hover:text-primary"
          aria-label={`${messages.workCard.viewDemo} — ${title}`}
        >
          <span className="material-symbols-outlined text-base">open_in_new</span>
          {messages.workCard.viewDemo}
        </a>
      ) : null}
    </div>
  );
}
