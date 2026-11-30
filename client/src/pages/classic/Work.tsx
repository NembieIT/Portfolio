import ProjectCard from '../../components/work/ProjectCard';
import { PROJECTS } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from './Reveal';

export default function Work() {
  const { messages } = useLanguage();

  return (
    <div className="flex flex-col w-full px-margin-desktop py-stack-lg gap-stack-lg">
      <Reveal>
        <div className="w-full flex flex-col gap-stack-md border-b border-black/10 pb-gutter md:flex-row md:items-end md:justify-between md:gap-gutter">
          <div className="flex flex-col gap-4 min-w-0">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-[0.2em] flex items-center gap-4">
              <div className="w-8 h-[1px] bg-primary"></div>
              {messages.workPage.kicker}
            </span>
            <h1 className="font-display-xl text-display-lg-mobile md:text-display-lg xl:text-display-xl text-on-background leading-tight">
              {messages.workPage.heading}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {messages.workPage.description}
              <span className="font-code-md text-code-md text-primary ml-3">
                ({messages.workPage.projectCount(PROJECTS.length)})
              </span>
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-[0.2em] [writing-mode:vertical-rl] transform rotate-180">
              {messages.workPage.kicker}
            </span>
            <div className="h-16 w-px bg-black/20"></div>
            <span className="font-headline-md text-headline-md text-primary italic">
              {messages.workPage.projectCount(PROJECTS.length)}
            </span>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter relative w-full">
        {PROJECTS.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
