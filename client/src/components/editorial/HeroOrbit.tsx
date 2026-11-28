import { lazy, Suspense } from 'react';
import { ENHANCED_MOTION_QUERY } from '../../animations/motion';
import { useMediaQuery } from '../../animations/useMediaQuery';
import { useLanguage } from '../../i18n/LanguageContext';

const OrbitStudy = lazy(() => import('../three/OrbitStudy'));

/** Static CSS rings shown on touch devices and with reduced motion — no WebGL download. */
function OrbitFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <span className="absolute left-[6%] top-[32%] h-[34%] w-[34%] rounded-[50%] border border-secondary/20" />
      <span className="absolute right-[6%] top-[42%] h-[28%] w-[28%] rounded-[50%] border border-primary/20" />
      <span className="h-[64%] w-[64%] rounded-[50%] border border-primary/25" />
    </div>
  );
}

export default function HeroOrbit() {
  const { messages } = useLanguage();
  const enhanced = useMediaQuery(ENHANCED_MOTION_QUERY);

  return (
    <div className="relative h-full w-full">
      {enhanced ? (
        <Suspense fallback={<OrbitFallback />}>
          <OrbitStudy className="absolute inset-0" />
        </Suspense>
      ) : (
        <OrbitFallback />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/85"
      />

      <div className="pointer-events-none absolute right-0 top-2 hidden flex-col items-end gap-1 border-r border-primary/50 pr-4 text-right sm:flex">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-primary">
          {messages.editorial.orbitLabel}
        </span>
        <span className="font-code-md text-code-md text-on-surface-variant">
          {messages.editorial.orbitHint}
        </span>
      </div>
    </div>
  );
}
