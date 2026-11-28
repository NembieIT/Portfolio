import Reveal from '../../common/Reveal';
import { useLanguage } from '../../../i18n/LanguageContext';
import LineReveal, { splitIntoLines } from './LineReveal';

type ShowcaseIntroProps = {
  count: number;
  level?: 1 | 2;
};

export default function ShowcaseIntro({ count, level = 2 }: ShowcaseIntroProps) {
  const { messages } = useLanguage();
  const Heading = level === 1 ? 'h1' : 'h2';

  return (
    <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
      <Reveal className="flex flex-col gap-5 lg:col-span-3">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
          {messages.editorial.workKicker}
        </span>
        <span
          aria-hidden="true"
          className="font-editorial text-[clamp(4rem,9vw,8rem)] leading-none text-primary/25"
        >
          02
        </span>
      </Reveal>
      <div className="flex flex-col gap-6 lg:col-span-8 lg:col-start-5">
        <Heading
          id="showcase-heading"
          className="font-editorial text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.03em] text-on-background"
        >
          <LineReveal lines={splitIntoLines(messages.workPage.heading)} />
        </Heading>
        <Reveal delay={120}>
          <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
            {messages.workPage.description}
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
            <span>{messages.showcase.introLabel}</span>
            <span className="font-semibold text-primary">
              {String(count).padStart(2, '0')} / {messages.showcase.introUnit}
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
