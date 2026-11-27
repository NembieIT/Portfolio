import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ProjectLinks({ project }: { project: ProjectDto }) {
  const { messages } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 border border-white/25 px-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-background transition-colors duration-300 hover:border-primary hover:text-primary"
        aria-label={`${messages.workCard.viewGithub} — ${project.title}`}
      >
        <span className="material-symbols-outlined text-base">code</span>
        {messages.workCard.viewGithub}
      </a>
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 bg-primary px-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-primary transition-transform duration-300 hover:translate-x-1"
          aria-label={`${messages.workCard.viewDemo} — ${project.title}`}
        >
          <span className="material-symbols-outlined text-base">open_in_new</span>
          {messages.workCard.viewDemo}
        </a>
      ) : null}
    </div>
  );
}
