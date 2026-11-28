import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../i18n/LanguageContext';
import { getProjectCopy } from '../work/projectCopy';
import { resolveProjectImage } from '../work/projectImages';
import ProjectLinks from './ProjectLinks';
import Reveal from '../common/Reveal';
import TiltCard from './TiltCard';

type ProjectTileProps = {
  project: ProjectDto;
  index: number;
};

export default function ProjectTile({ project, index }: ProjectTileProps) {
  const { locale } = useLanguage();
  const { title, description } = getProjectCopy(project, locale);
  const number = String(index + 1).padStart(2, '0');

  return (
    <Reveal delay={(index % 2) * 110}>
      <article className="group flex flex-col gap-5 border-t border-black/15 pt-5">
        <div className="flex items-start justify-between font-code-md text-code-md uppercase tracking-[0.16em] text-on-surface-variant">
          <span className="text-primary">#{number}</span>
          <span>{project.category}</span>
        </div>
        <TiltCard className="relative aspect-[4/3] overflow-hidden border border-black/15 bg-surface-container shadow-sm">
          <img
            src={resolveProjectImage(project.title, project.imageUrl)}
            alt={project.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          <span className="pointer-events-none absolute inset-0 transition-shadow duration-300 group-hover:shadow-[inset_0_0_0_3px_var(--color-primary)]" />
        </TiltCard>
        <h3 className="font-editorial text-headline-lg text-headline-lg text-on-background">
          {title}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant">{description}</p>
        <ProjectLinks project={project} />
      </article>
    </Reveal>
  );
}
