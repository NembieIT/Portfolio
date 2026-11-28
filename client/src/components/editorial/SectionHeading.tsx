import Reveal from '../common/Reveal';

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  level?: 1 | 2;
};

export default function SectionHeading({
  kicker,
  title,
  description,
  level = 2,
}: SectionHeadingProps) {
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
          {kicker}
        </span>
      </Reveal>
      <Reveal delay={90}>
        <Heading className="font-editorial text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-on-background">
          {title}
        </Heading>
      </Reveal>
      {description ? (
        <Reveal delay={160}>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            {description}
          </p>
        </Reveal>
      ) : null}
      <div aria-hidden="true" className="w-full h-px bg-black/15" />
    </div>
  );
}
