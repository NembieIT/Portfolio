import { Link } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useParallax } from '../animations/useParallax';
import Reveal from '../components/common/Reveal';
import HeroOrbit from '../components/editorial/HeroOrbit';
import ParallaxLayer from '../components/editorial/ParallaxLayer';
import ShowcaseSection from '../components/editorial/showcase/ShowcaseSection';
import StaggerList from '../components/editorial/StaggerList';
import { useProjects } from '../hooks/useProjects';
import { useLanguage } from '../i18n/LanguageContext';
import portraitImg from '../pics/gioithieu.jpg';

gsap.registerPlugin(ScrollTrigger);

const ScrollCue = lazy(() => import('../components/editorial/ScrollCue'));

export default function Home() {
  const { state } = useProjects();
  const rootRef = useRef<HTMLDivElement>(null);
  const featured = state.status === 'ready' ? state.projects.slice(0, 3) : [];

  useParallax(rootRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-scroll-rise').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative w-full bg-background">
      <Hero />
      <Manifesto projectCount={state.status === 'ready' ? state.projects.length : 3} />
      <ShowcaseSection key="home-showcase" projects={featured} status={state.status} />
      <FieldNotes />
      <Closer />
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-between bg-background px-margin-desktop pb-stack-xl pt-8">
      {/* Masthead bar — pinned cleanly above the 3D orbit canvas */}
      <div className="relative z-10 mx-auto w-full max-w-container-max">
        <Reveal className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4 font-label-sm text-label-sm uppercase tracking-[0.22em] text-on-surface-variant">
          <span className="flex items-center gap-2">
            <span className="text-secondary" aria-hidden="true">
              ◆
            </span>
            {messages.editorial.issue}
          </span>
          <span className="hidden sm:inline">{messages.editorial.masthead}</span>
          <span>{messages.hero.kicker}</span>
        </Reveal>
      </div>

      {/* Three.js 3D orbital gyroscope adapted for warm cream canvas */}
      <div className="pointer-events-none absolute left-[var(--spacing-margin-desktop)] right-[var(--spacing-margin-desktop)] top-[6.5rem] z-0 h-[clamp(340px,50vh,560px)]">
        <div className="pointer-events-auto h-full w-full">
          <HeroOrbit />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-auto w-full max-w-container-max pt-24">

        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12 lg:items-end">
          {/* Left — headline + CTAs */}
          <div className="flex flex-col gap-6 lg:col-span-9">
            <ParallaxLayer speed={-0.05}>
              <Reveal>
                <h1 className="font-editorial text-[clamp(3.2rem,10vw,9rem)] font-medium uppercase leading-[0.86] tracking-[-0.04em] text-on-surface">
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
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/work"
                  className="group inline-flex min-h-12 items-center gap-3 bg-primary px-8 py-4 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7A2518] hover:shadow-md"
                >
                  {messages.hero.cta}
                  <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center border border-primary/60 px-6 py-3 font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/5"
                >
                  {messages.hero.ctaSecondary}
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right — sidebar info + scroll cue */}
          <ParallaxLayer speed={0.12} className="hidden lg:col-span-3 lg:block">
            <Reveal
              delay={260}
              variant="left"
              className="flex flex-col gap-4 border-l border-secondary/50 pl-6"
            >
              <span className="font-code-md text-code-md uppercase tracking-[0.2em] text-primary">
                01 / 04
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {messages.hero.description}
              </p>
              <span className="flex items-center gap-3 font-label-sm text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                <Suspense
                  fallback={
                    <motion.span
                      aria-hidden="true"
                      className="inline-block font-code-md text-code-md text-primary"
                      animate={{ y: [0, 6, 0] }}
                      transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                    >
                      ↓
                    </motion.span>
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

// ─── Manifesto ───────────────────────────────────────────────────────────────

function Manifesto({ projectCount }: { projectCount: number }) {
  const { locale, messages } = useLanguage();
  const reduced = useReducedMotion();
  const [portraitHovered, setPortraitHovered] = useState(false);

  return (
    <section className="relative z-10 border-t border-black/10 bg-surface-container px-margin-desktop py-stack-xl text-on-surface">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        {/* Left Kicker + Quick Editorial Metrics */}
        <Reveal className="flex flex-col gap-6 lg:col-span-3">
          <div className="flex flex-col gap-4">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
              {messages.editorial.manifestoKicker}
            </span>
            <div aria-hidden="true" className="h-px w-16 bg-secondary/60" />
          </div>

          <dl className="mt-4 hidden flex-col gap-5 border-l border-secondary/50 pl-5 lg:flex">
            <div>
              <dt className="font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                {locale === 'vi' ? 'Dự án nổi bật' : 'Selected Works'}
              </dt>
              <dd className="font-editorial text-headline-lg text-primary">
                {String(projectCount).padStart(2, '0')}
              </dd>
            </div>
            <div>
              <dt className="font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                {locale === 'vi' ? 'Công cụ' : 'Core Tools'}
              </dt>
              <dd className="font-editorial text-headline-lg text-primary">
                {String(messages.skills.length).padStart(2, '0')}
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* Body */}
        <div className="flex flex-col gap-10 lg:col-span-9">
          <h2 className="gsap-scroll-rise font-editorial text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-on-surface">
            {messages.homeAbout.heading}
          </h2>

          <div className="grid grid-cols-1 gap-gutter md:grid-cols-[1fr_0.75fr] md:items-start">
            {/* Text + skills */}
            <Reveal delay={100} className="flex flex-col gap-6">
              {messages.homeAbout.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="mr-2 font-label-sm text-label-sm uppercase tracking-[0.18em] text-on-surface-variant">
                  {messages.homeAbout.skillHeading}
                </span>
                {messages.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-secondary/35 bg-background/80 px-3 py-1.5 font-code-md text-code-md text-on-surface transition-colors duration-300 hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Portrait with huongfusa-inspired spring hover tilt + huynguyentony corner frame */}
            <ParallaxLayer speed={0.12} className="relative">
              <Reveal delay={200} className="ornament-corners relative">
                <div
                  className="absolute -inset-3 rotate-2 border border-secondary/45 bg-background/40 transition-transform duration-500"
                  aria-hidden="true"
                />
                <motion.div
                  onHoverStart={() => setPortraitHovered(true)}
                  onHoverEnd={() => setPortraitHovered(false)}
                  whileHover={reduced ? undefined : { rotate: -5, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="group relative cursor-pointer overflow-hidden rounded-[15px] border border-black/15 bg-surface shadow-md will-change-transform hover:shadow-2xl"
                >
                  <img
                    src={portraitImg}
                    alt={`${messages.hero.name} — full-stack developer`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {/* Instant contrast vignette & gold inner border on hover */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                      portraitHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1008]/75 via-transparent to-transparent" />
                    <div className="absolute inset-0 shadow-[inset_0_0_0_3px_#C9A24B]" />
                  </div>

                  {/* Resting vs Hover Role Badge */}
                  <span
                    className={`absolute bottom-4 left-4 px-4 py-2 font-label-sm text-label-sm uppercase tracking-[0.18em] transition-colors duration-200 ${
                      portraitHovered
                        ? 'bg-[#6E1A17] text-[#E3C36B] shadow-lg'
                        : 'bg-on-surface text-background'
                    }`}
                  >
                    {portraitHovered
                      ? locale === 'vi'
                        ? '◆ Cần Thơ · 2026'
                        : '◆ Cần Thơ · 2026'
                      : 'Full-stack Developer'}
                  </span>
                </motion.div>
              </Reveal>
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Field Notes ─────────────────────────────────────────────────────────────

function FieldNotes() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 border-t border-black/10 bg-surface-container px-margin-desktop py-stack-xl">
      <div className="mx-auto grid max-w-container-max grid-cols-1 gap-gutter lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-4">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-primary">
            {messages.editorial.notesKicker}
          </span>
          <div aria-hidden="true" className="h-px w-16 bg-secondary/60" />
        </Reveal>
        <StaggerList
          className="flex flex-col lg:col-span-8"
          itemClassName="grid grid-cols-[3rem_1fr] gap-4 border-b border-black/10 py-6"
          items={messages.aboutPage.approach.items.map((item, index) => ({
            key: item,
            content: (
              <>
                <span className="font-code-md text-code-md font-medium text-primary">
                  ◆ {String(index + 1).padStart(2, '0')}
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

// ─── Closer (Deep Vietnamese Lacquer Highlight Block) ─────────────────────────

function Closer() {
  const { messages } = useLanguage();

  return (
    <section className="relative z-10 bg-background px-margin-desktop py-stack-xl">
      <div className="mx-auto max-w-container-max bg-[#6E1A17] px-gutter py-stack-lg text-[#F5EDE0] shadow-xl md:px-14">
        <div className="flex flex-col gap-gutter md:flex-row md:items-end md:justify-between">
          <ParallaxLayer speed={-0.06} className="flex-1">
            <Reveal className="flex flex-col gap-5">
              <span className="font-label-sm text-label-sm uppercase tracking-[0.25em] text-[#E3C36B]">
                ◆ {messages.editorial.closerKicker}
              </span>
              <h2 className="font-editorial text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.92] text-[#F5EDE0]">
                {messages.editorial.closerTitle}
              </h2>
              <p className="max-w-xl font-body-lg text-body-lg text-[#F5EDE0]/85">
                {messages.editorial.closerText}
              </p>
            </Reveal>
          </ParallaxLayer>
          <Reveal delay={120}>
            <Link
              to="/contact"
              className="group inline-flex min-h-12 items-center gap-3 bg-[#E3C36B] px-8 py-4 font-label-sm text-label-sm font-semibold uppercase tracking-[0.2em] text-[#271712] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5EDE0]"
            >
              {messages.hero.ctaSecondary}
              <span className="material-symbols-outlined text-base transition-transform duration-300 group-hover:translate-x-1">
                north_east
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
