import { Link } from 'react-router-dom';
import { lazy, Suspense, useRef } from 'react';
import { useParallax } from '../animations/useParallax';
import Reveal from '../components/common/Reveal';
import HeroOrbit from '../components/editorial/HeroOrbit';
import ParallaxLayer from '../components/editorial/ParallaxLayer';
import ShaderBackdrop from '../components/editorial/ShaderBackdrop';
import ShowcaseSection from '../components/editorial/showcase/ShowcaseSection';
import StaggerList from '../components/editorial/StaggerList';
import { useProjects } from '../hooks/useProjects';
import { useLanguage } from '../i18n/LanguageContext';
import portraitImg from '../pics/gioithieu.jpg';

const ScrollCue = lazy(() => import('../components/editorial/ScrollCue'));

export default function Home() {
  const { state } = useProjects();
  const rootRef = useRef<HTMLDivElement>(null);
  const featured = state.status === 'ready' ? state.projects.slice(0, 3) : [];

  useParallax(rootRef);

  return (
    <div ref={rootRef} className="relative w-full">
      <ShaderBackdrop />
      <Hero />
      <Manifesto />
      <ShowcaseSection key="home-showcase" projects={featured} status={state.status} />
      <FieldNotes />
      <Closer />
    </div>
  );
}

function Hero() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-end px-margin-desktop pb-stack-xl pt-16">
      <div className="pointer-events-none absolute left-[var(--spacing-margin-desktop)] right-[var(--spacing-margin-desktop)] top-[5rem] z-0 h-[clamp(340px,48vh,560px)]">
        <div className="pointer-events-auto h-full w-full">
          <HeroOrbit />
        </div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-container-max">
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 font-label-sm text-label-sm uppercase tracking-[0.22em] text-outline">
          <span>{messages.editorial.issue}</span>
          <span className="hidden sm:inline">{messages.editorial.masthead}</span>
          <span>{messages.hero.kicker}</span>
        </Reveal>
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-6 lg:col-span-9">
            <ParallaxLayer speed={-0.05}>
              <Reveal>
                <h1 className="font-editorial text-[clamp(3.2rem,10vw,9rem)] font-medium uppercase leading-[0.86] tracking-[-0.04em] text-on-background">
                  {messages.hero.greeting}
                  <br />
                  <span className="italic text-primary">{messages.hero.name}</span>
                </h1>
              </Reveal>
            </ParallaxLayer>
            <Reveal delay={90}>
              <p className="max-w-3xl font-body-lg text-body-lg text-on-surface-variant">
                {messages.hero.role}
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-2 flex flex-wrap items-center gap-6">
                <Link
                  to="/work"
                  className="group inline-flex min-h-12 items-center gap-3 bg-primary px-7 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-primary transition-transform duration-500 hover:translate-x-1"
                >
                  {messages.hero.cta}
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
                <Link
                  to="/contact"
                  className="min-h-11 border-b border-outline-variant pb-1 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  {messages.hero.ctaSecondary}
                </Link>
              </div>
            </Reveal>
          </div>
          <ParallaxLayer speed={0.12} className="hidden lg:col-span-3 lg:block">
            <Reveal
              delay={260}
              variant="left"
              className="flex flex-col gap-4 border-l border-white/15 pl-6"
            >
              <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">
                01 / 04
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {messages.hero.description}
              </p>
              <span className="flex items-center gap-3 font-label-sm text-label-sm uppercase tracking-[0.2em] text-outline">
                <Suspense
                  fallback={
                    <span aria-hidden="true" className="font-code-md text-code-md text-primary">
                      ↓
                    </span>
                  }
                >
                  <ScrollCue />
                </Suspense>
                {messages.editorial.scroll}
              </span>
            </Reveal>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 bg-paper px-margin-desktop py-stack-xl text-ink">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-3">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em]">
            {messages.editorial.manifestoKicker}
          </span>
          <div aria-hidden="true" className="h-px w-16 bg-ink/40" />
        </Reveal>
        <div className="flex flex-col gap-10 lg:col-span-9">
          <Reveal>
            <h2 className="font-editorial text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
              {messages.homeAbout.heading}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-[1fr_0.75fr] md:items-start">
            <Reveal delay={100} className="flex flex-col gap-6">
              {messages.homeAbout.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body-lg text-body-lg leading-relaxed text-ink/80"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="font-label-sm text-label-sm uppercase tracking-[0.18em] text-ink/80">
                  {messages.homeAbout.skillHeading}
                </span>
                {messages.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-ink/20 px-3 py-1 font-code-md text-code-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
            <ParallaxLayer speed={0.12} className="relative">
              <Reveal delay={200} className="relative">
                <div
                  className="absolute -inset-3 rotate-2 border border-ink/30"
                  aria-hidden="true"
                />
                <img
                  src={portraitImg}
                  alt={`${messages.hero.name} — full-stack developer`}
                  loading="lazy"
                  className="relative aspect-[4/5] w-full border border-ink/20 object-cover"
                />
                <span className="absolute -bottom-4 left-4 bg-ink px-4 py-2 font-label-sm text-label-sm uppercase tracking-[0.18em] text-paper">
                  Full-stack Developer
                </span>
              </Reveal>
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldNotes() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 border-t border-white/10 px-margin-desktop py-stack-xl">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
            {messages.editorial.notesKicker}
          </span>
        </Reveal>
        <StaggerList
          className="flex flex-col lg:col-span-8"
          itemClassName="grid grid-cols-[3rem_1fr] gap-4 border-b border-white/10 py-6"
          items={messages.aboutPage.approach.items.map((item, index) => ({
            key: item,
            content: (
              <>
                <span className="font-code-md text-code-md text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="font-body-lg text-body-lg text-on-surface-variant">{item}</p>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Closer() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 px-margin-desktop pb-stack-xl">
      <div className="mx-auto flex max-w-container-max flex-col gap-gutter border-y border-white/15 py-stack-lg md:flex-row md:items-end md:justify-between">
        <ParallaxLayer speed={-0.07} className="flex-1">
          <Reveal className="flex flex-col gap-5">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {messages.editorial.closerKicker}
            </span>
            <h2 className="font-editorial text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] text-on-background">
              {messages.editorial.closerTitle}
            </h2>
            <p className="max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              {messages.editorial.closerText}
            </p>
          </Reveal>
        </ParallaxLayer>
        <Reveal delay={120}>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center gap-3 bg-primary px-7 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-primary transition-transform duration-500 hover:translate-x-1"
          >
            {messages.hero.ctaSecondary}
            <span className="material-symbols-outlined text-base">north_east</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
