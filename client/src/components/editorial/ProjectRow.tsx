import type { ProjectDto } from '@shared/index';
import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';
import { useLanguage } from '../../i18n/LanguageContext';
import { getProjectCopy } from '../work/projectCopy';
import { resolveProjectImage } from '../work/projectImages';

type ProjectRowProps = {
  project: ProjectDto;
  index: number;
};

export default function ProjectRow({ project, index }: ProjectRowProps) {
  const { locale } = useLanguage();
  const { title, description } = getProjectCopy(project, locale);
  const number = String(index + 1).padStart(2, '0');

  return (
    <Reveal delay={index * 90}>
      <Link
        to="/work"
        className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-black/10 py-6 transition-colors duration-300 hover:bg-black/[0.025] md:grid-cols-[auto_1fr_6rem_auto] md:gap-8"
      >
        <span className="font-code-md text-code-md text-primary">{number}</span>
        <div className="min-w-0">
          <h3 className="font-display-lg-mobile text-display-lg-mobile text-on-background transition-colors duration-300 group-hover:text-primary md:text-headline-lg">
            {title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
            {description}
          </p>
        </div>
        <div className="hidden h-16 w-24 overflow-hidden border border-black/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100 md:block">
          <img
            src={resolveProjectImage(project.title, project.imageUrl)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <span className="material-symbols-outlined text-on-surface-variant transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary">
          arrow_outward
        </span>
      </Link>
    </Reveal>
  );
}
