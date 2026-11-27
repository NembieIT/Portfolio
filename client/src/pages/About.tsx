import { lazy, Suspense, useCallback, useState } from 'react';
import { ENHANCED_MOTION_QUERY } from '../animations/motion';
import { useMediaQuery } from '../animations/useMediaQuery';
import Lightbox from '../components/common/Lightbox';
import Reveal from '../components/common/Reveal';
import SectionHeading from '../components/editorial/SectionHeading';
import TimelineTree from '../components/editorial/TimelineTree';
import { useLanguage } from '../i18n/LanguageContext';
import portraitImg from '../pics/gioithieu.jpg';
import uxCertificateImg from '../pics/CERTIFICATE_UX.jpeg';
import useContestImg from '../pics/useContest.jpg';

const InteractivePortrait = lazy(() => import('../components/three/InteractivePortrait'));

const TIMELINE_IMAGES: ReadonlyArray<string | undefined> = [
  undefined,
  uxCertificateImg,
  useContestImg,
  undefined,
  undefined,
];

const TOOLKIT: Record<'frontend' | 'backend' | 'ai', readonly string[]> = {
  frontend: ['ReactJS', 'TypeScript', 'TailwindCSS', 'Three.js'],
  backend: ['NodeJS', 'Express', 'Java Spring Boot', 'MongoDB', 'MySQL'],
  ai: ['Python', 'YOLOv8', 'AI Agents', 'Figma'],
};

export default function About() {
  const { messages } = useLanguage();
  const { aboutPage } = messages;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const lightboxStage =
    lightboxIndex !== null ? messages.aboutPage.timeline.stages[lightboxIndex] : undefined;
  const lightboxSrc = lightboxIndex !== null ? TIMELINE_IMAGES[lightboxIndex] : undefined;

  return (
    <div className="relative w-full">
      <Hero />
      <section className="border-t border-white/10 px-margin-desktop py-stack-xl">
        <div className="mx-auto max-w-container-max">
          <SectionHeading
            kicker={messages.editorial.notesKicker}
            title={aboutPage.timeline.title}
          />
          <div className="mt-stack-md">
            <TimelineTree
              stages={aboutPage.timeline.stages}
              images={TIMELINE_IMAGES}
              viewImageLabel={aboutPage.viewFullImage}
              onOpenImage={openLightbox}
            />
          </div>
        </div>
      </section>
      <Toolkit />
      <MarginNotes />
      <Vision />
      {lightboxStage && lightboxSrc ? (
        <Lightbox
          src={lightboxSrc}
          alt={lightboxStage.title}
          caption={`${lightboxStage.period} · ${lightboxStage.title}`}
          closeLabel={messages.aboutPage.closeImage}
          onClose={closeLightbox}
        />
      ) : null}
    </div>
  );
}

/** Plain image on touch devices and with reduced motion — no WebGL download. */
function PortraitFallback({ alt }: { alt: string }) {
  return (
    <img
      src={portraitImg}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="relative aspect-[4/5] w-full border border-white/10 object-cover"
    />
  );
}

function Hero() {
  const { locale, messages } = useLanguage();
  const { aboutPage } = messages;
  const enhanced = useMediaQuery(ENHANCED_MOTION_QUERY);
  const portraitAlt = `${messages.hero.name} — full-stack developer`;

  return (
    <section className="relative px-margin-desktop pb-stack-lg pt-stack-xl">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Reveal>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {aboutPage.kicker}
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="font-editorial text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.02em] text-on-background">
              {aboutPage.heading}
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              {aboutPage.intro}
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {messages.skills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="border border-white/15 px-3 py-1 font-code-md text-code-md text-on-surface-variant"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={150} variant="scale" className="relative lg:col-span-5">
          <div aria-hidden="true" className="absolute -inset-4 rotate-3 border border-white/15" />
          {enhanced ? (
            <Suspense fallback={<PortraitFallback alt={portraitAlt} />}>
              <InteractivePortrait
                src={portraitImg}
                alt={portraitAlt}
                hint={messages.editorial.portraitHint}
                rotatingLabel={messages.editorial.rotatingPortrait}
                className="border border-white/10"
              />
            </Suspense>
          ) : (
            <PortraitFallback alt={portraitAlt} />
          )}
          <span className="mt-4 block font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline">
            {messages.editorial.portraitHint}
          </span>
          <div className="flex flex-col gap-1 border-t border-white/15 pt-4 font-label-sm text-label-sm uppercase tracking-[0.16em] text-outline">
            <span className="text-primary">{aboutPage.education.school}</span>
            <span>
              {aboutPage.education.degree} ·{' '}
              {locale === 'vi' ? 'Cần Thơ, Việt Nam' : 'Cần Thơ, Vietnam'}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Toolkit() {
  const { messages } = useLanguage();
  const { aboutPage } = messages;
  const sections = [
    { key: 'frontend', title: aboutPage.toolkit.frontend },
    { key: 'backend', title: aboutPage.toolkit.backend },
    { key: 'ai', title: aboutPage.toolkit.ai },
  ] as const;

  return (
    <section className="px-margin-desktop py-stack-xl">
      <div className="mx-auto max-w-container-max">
        <SectionHeading kicker={messages.editorial.toolkitKicker} title={aboutPage.toolkit.title} />
        <div className="mt-10 grid grid-cols-1 gap-gutter md:grid-cols-3">
          {sections.map(({ key, title }, index) => (
            <Reveal
              key={key}
              delay={index * 100}
              className="flex flex-col gap-5 border-t border-primary/50 pt-6"
            >
              <h3 className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-background">
                {title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {TOOLKIT[key].map((tool) => (
                  <span
                    key={tool}
                    className="border border-white/15 bg-surface-container-low/60 px-3 py-2 font-code-md text-code-md text-on-surface-variant"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarginNotes() {
  const { messages } = useLanguage();
  const { aboutPage } = messages;
  const languages = [
    aboutPage.languages.vietnamese,
    aboutPage.languages.english,
    aboutPage.languages.japanese,
  ];

  return (
    <section className="border-t border-white/10 px-margin-desktop py-stack-xl">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-2">
        <Reveal className="flex flex-col gap-6 border-t border-white/15 pt-6">
          <h2 className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary">
            {aboutPage.languages.title}
          </h2>
          {languages.map((language) => (
            <div
              key={language.name}
              className="flex items-center justify-between border-b border-white/10 pb-4"
            >
              <span className="font-body-lg text-body-lg text-on-surface">{language.name}</span>
              <span className="font-code-md text-code-md text-primary">{language.level}</span>
            </div>
          ))}
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-6 border-t border-white/15 pt-6">
          <h2 className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary">
            {aboutPage.certificates.title}
          </h2>
          {[aboutPage.certificates.ux, aboutPage.certificates.use].map((certificate) => (
            <div
              key={certificate}
              className="flex items-center gap-4 border-b border-white/10 pb-4 font-body-lg text-body-lg text-on-surface"
            >
              <span className="material-symbols-outlined text-primary">verified</span>
              <span>{certificate}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Vision() {
  const { messages } = useLanguage();

  return (
    <section className="bg-paper px-margin-desktop py-stack-xl text-ink">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em]">
            {messages.editorial.visionKicker}
          </span>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-8 lg:col-span-8">
          <h2 className="font-editorial text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
            {messages.aboutPage.vision.title}
          </h2>
          <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-ink/80">
            {messages.aboutPage.vision.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
