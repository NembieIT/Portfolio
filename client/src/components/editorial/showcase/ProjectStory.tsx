import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../../i18n/LanguageContext';
import { resolveProjectImage } from '../../work/projectImages';
import Reveal from '../../common/Reveal';
import TiltCard from '../TiltCard';
import StoryCopy from './StoryCopy';

type ProjectStoryProps = {
  project: ProjectDto;
  index: number;
  total?: number;
  variant?: 'featured' | 'gallery';
  reverse?: boolean;
  compact?: boolean;
};

export default function ProjectStory({
  project,
  index,
  total,
  variant = 'gallery',
  reverse = false,
  compact = false,
}: ProjectStoryProps) {
  const { messages } = useLanguage();
  const featured = variant === 'featured';
  const image = resolveProjectImage(project.title, project.imageUrl);

  if (featured) {
    return (
      <article className="grid grid-cols-1 gap-gutter lg:grid-cols-12 lg:items-center">
        <div
          className={`relative ${
            reverse ? 'lg:col-start-6 lg:row-start-1' : 'lg:col-start-1'
          } lg:col-span-7`}
        >
          <span
            aria-hidden="true"
            className="absolute -inset-4 hidden rotate-1 border border-primary/20 lg:block"
          />
          <div data-showcase-parallax="0.06">
            <div
              data-showcase-reveal
              className="relative aspect-[16/11] overflow-hidden border border-white/10 bg-immersive-navy"
            >
              <TiltCard className="relative h-full w-full">
                <img
                  src={image}
                  alt={project.alt}
                  width={1600}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
                />
                <span className="absolute left-5 top-5 border border-white/30 bg-background/70 px-3 py-2 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-background backdrop-blur-sm">
                  {messages.showcase.featuredLabel}
                </span>
              </TiltCard>
            </div>
          </div>
        </div>
        <Reveal
          delay={140}
          className={`flex flex-col gap-6 ${
            reverse ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-9'
          } lg:col-span-4`}
        >
          <StoryCopy project={project} index={index} total={total} featured />
        </Reveal>
      </article>
    );
  }

  if (compact) {
    return (
      <article className="h-[92%] max-h-[680px] w-[min(82vw,1160px)] shrink-0 border-t border-white/10 pt-5">
        <div className="grid h-full grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-8">
          <figure
            data-showcase-reveal
            className={`relative h-full overflow-hidden border border-white/10 bg-immersive-navy ${
              reverse ? 'order-2' : ''
            }`}
          >
            <TiltCard className="relative h-full w-full">
              <img
                src={image}
                alt={project.alt}
                width={1200}
                height={1500}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </TiltCard>
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-background/90 via-background/60 to-transparent px-5 pb-4 pt-12 font-label-sm text-label-sm leading-relaxed text-on-background">
              {project.alt}
            </figcaption>
          </figure>
          <Reveal delay={80} className="flex h-full min-w-0 flex-col justify-center">
            <StoryCopy project={project} index={index} total={total} compact />
          </Reveal>
        </div>
      </article>
    );
  }

  return (
    <article className="grid w-[min(90vw,840px)] shrink-0 snap-start grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] sm:gap-8">
      <div data-showcase-parallax="0.04" className={reverse ? 'sm:order-2' : ''}>
        <figure
          data-showcase-reveal
          className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-immersive-navy"
        >
          <TiltCard className="relative h-full w-full">
            <img
              src={image}
              alt={project.alt}
              width={1200}
              height={1500}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </TiltCard>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-background/90 via-background/60 to-transparent px-4 pb-3 pt-10 font-label-sm text-label-sm leading-relaxed text-on-background">
            {project.alt}
          </figcaption>
        </figure>
      </div>
      <Reveal delay={80} className={`min-w-0 ${reverse ? 'sm:order-1' : ''}`}>
        <StoryCopy project={project} index={index} total={total} />
      </Reveal>
    </article>
  );
}
