import type { ProjectDto } from '@shared/index';
import { useLanguage } from '../../../i18n/LanguageContext';
import { getProjectCopy } from '../../work/projectCopy';
import ProjectLinks from '../ProjectLinks';

type StoryCopyProps = {
  project: ProjectDto;
  index: number;
  total?: number;
  featured?: boolean;
  compact?: boolean;
};

export default function StoryCopy({
  project,
  index,
  total,
  featured = false,
  compact = false,
}: StoryCopyProps) {
  const { locale, messages } = useLanguage();
  const { title, description } = getProjectCopy(project, locale);
  const number = String(index + 1).padStart(2, '0');
  const stack = project.tech
    .split('•')
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <div className={`flex flex-col ${featured ? 'gap-6' : compact ? 'gap-4' : 'gap-5'}`}>
      <div className="flex items-center gap-3 font-code-md text-code-md uppercase tracking-[0.18em]">
        <span className="text-immersive-blue">
          #{number}
          {total ? <span className="text-outline"> / {String(total).padStart(2, '0')}</span> : null}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
        <span className="text-outline">{project.category}</span>
      </div>
      <h3
        className={
          featured
            ? 'font-editorial text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.02em] text-on-background'
            : compact
              ? 'font-editorial text-[clamp(2rem,3vw,3.25rem)] leading-[1.02] tracking-[-0.02em] text-on-background'
              : 'font-editorial text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.02] text-on-background'
        }
      >
        {title}
      </h3>
      {featured ? null : (
        <p className="font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline">
          {messages.showcase.overviewLabel}
        </p>
      )}
      <p
        className={`text-pretty font-body-md text-body-md leading-relaxed text-on-surface-variant ${
          compact ? 'max-w-[62ch]' : ''
        }`}
      >
        {description}
      </p>
      <dl
        className={`grid grid-cols-1 gap-3 border-y border-white/10 ${compact ? 'py-4' : 'py-4'}`}
      >
        <div className="grid grid-cols-[4.5rem_1fr] gap-3">
          <dt className="font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline">
            {messages.showcase.roleLabel}
          </dt>
          <dd className="font-code-md text-code-md text-on-surface-variant">{project.category}</dd>
        </div>
        <div className="grid grid-cols-[4.5rem_1fr] gap-3">
          <dt className="font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline">
            {messages.showcase.stackLabel}
          </dt>
          <dd>
            {featured ? (
              <span className="font-code-md text-code-md text-on-surface-variant">
                {project.tech}
              </span>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="border border-white/15 bg-white/[0.03] px-2.5 py-1 font-code-md text-code-md text-on-surface-variant"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      </dl>
      <ProjectLinks project={project} />
    </div>
  );
}
