import type { ProjectDto } from '@shared/index';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';
import { useProjectDetail } from '../../ui/ProjectDetailContext';
import { resolveProjectImage } from './projectImages';

type AccentStyles = {
  bar: string;
  text: string;
  chip: string;
  hoverShadow: string;
  hoverBorder: string;
  buttonSolid: string;
};

const ACCENT_STYLES: Record<ProjectDto['accent'], AccentStyles> = {
  primary: {
    bar: 'bg-primary',
    text: 'text-primary',
    chip: 'bg-background/90 border-primary/40 text-primary',
    hoverShadow: 'hover:shadow-primary/15',
    hoverBorder: 'hover:border-primary/50',
    buttonSolid: 'bg-primary text-on-primary',
  },
  secondary: {
    bar: 'bg-secondary',
    text: 'text-secondary',
    chip: 'bg-background/90 border-secondary/45 text-secondary',
    hoverShadow: 'hover:shadow-secondary/15',
    hoverBorder: 'hover:border-secondary/50',
    buttonSolid: 'bg-secondary text-on-secondary',
  },
  'inverse-primary': {
    bar: 'bg-[#6E1A17]',
    text: 'text-[#6E1A17]',
    chip: 'bg-[#6E1A17]/95 border-[#E3C36B]/50 text-[#E3C36B]',
    hoverShadow: 'hover:shadow-primary/15',
    hoverBorder: 'hover:border-primary/50',
    buttonSolid: 'bg-[#6E1A17] text-[#F5EDE0]',
  },
};

type ProjectCardProps = {
  project: ProjectDto;
  className?: string;
};

export default function ProjectCard({ project, className = '' }: ProjectCardProps) {
  const { locale, messages } = useLanguage();
  const { openProjectDetail } = useProjectDetail();
  const reduced = useReducedMotion();
  const accent = ACCENT_STYLES[project.accent];

  const isVietnamese = locale === 'vi';
  const title = isVietnamese && project.titleVi ? project.titleVi : project.title;
  const description =
    isVietnamese && project.descriptionVi ? project.descriptionVi : project.description;
  const imageSrc = resolveProjectImage(project.title, project.imageUrl);

  return (
    <motion.article
      whileHover={reduced ? undefined : { rotate: -1.8, y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-black/10 bg-surface shadow-sm transition-shadow duration-500 hover:shadow-2xl ${accent.hoverShadow} ${accent.hoverBorder} ${className}`}
    >
      <div className={`h-1 w-full ${accent.bar}`} />
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
        <img
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          alt={project.alt}
          src={imageSrc}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1008]/45 via-transparent to-transparent" />
        <span className="pointer-events-none absolute inset-0 transition-shadow duration-300 group-hover:shadow-[inset_0_0_0_3px_var(--color-primary)]" />
        <span
          className={`absolute left-4 top-4 rounded-sm border px-3 py-1.5 font-label-sm text-label-sm uppercase tracking-widest backdrop-blur-sm ${accent.chip}`}
        >
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-gutter">
        <h3 className="font-editorial text-headline-md leading-tight text-on-background">
          {title}
        </h3>
        <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
          {description}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-black/10 pt-4">
          <button
            type="button"
            onClick={() => openProjectDetail(project)}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 font-label-sm text-label-sm uppercase tracking-widest transition-transform duration-300 hover:scale-[1.03] ${accent.buttonSolid}`}
            aria-label={`${messages.workCard.viewDetails} — ${title}`}
          >
            <span className="material-symbols-outlined text-base">article</span>
            {messages.workCard.viewDetails}
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-md border border-black/15 px-4 py-2 font-label-sm text-label-sm uppercase tracking-widest transition-colors duration-300 hover:border-primary hover:bg-primary/5 ${accent.text}`}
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
              className={`inline-flex items-center gap-2 rounded-md border border-black/15 px-4 py-2 font-label-sm text-label-sm uppercase tracking-widest transition-colors duration-300 hover:border-primary hover:bg-primary/5 ${accent.text}`}
              aria-label={`${messages.workCard.viewDemo} — ${title}`}
            >
              <span className="material-symbols-outlined text-base">open_in_new</span>
              {messages.workCard.viewDemo}
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
