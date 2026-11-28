import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../i18n/LanguageContext';
import { getProjectCopy } from '../work/projectCopy';
import { resolveProjectImage } from '../work/projectImages';
import ProjectLinks from './ProjectLinks';
import Reveal from '../common/Reveal';
import TiltCard from './TiltCard';

export default function ProjectSpread({ project }: { project: ProjectDto }) {
  const { locale, messages } = useLanguage();
  const { title, description } = getProjectCopy(project, locale);

  return (
    <Reveal className="group">
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12 lg:items-end">
        <TiltCard className="relative aspect-[16/10] overflow-hidden border border-black/15 bg-surface-container shadow-md lg:col-span-7">
          <img
            src={resolveProjectImage(project.title, project.imageUrl)}
            alt={project.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1008]/60 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 border border-secondary/50 bg-[#6E1A17] px-3 py-2 font-label-sm text-label-sm uppercase tracking-[0.18em] text-[#E3C36B]">
            {project.category}
          </span>
        </TiltCard>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">
            01 / {messages.workPage.kicker}
          </span>
          <h3 className="font-editorial text-[clamp(2.25rem,4vw,3.75rem)] leading-[0.98] text-on-background">
            {title}
          </h3>
          <p className="font-body-lg text-body-lg text-on-surface-variant">{description}</p>
          <ProjectLinks project={project} />
        </div>
      </div>
    </Reveal>
  );
}
