import { lazy, Suspense } from 'react';
import { ENHANCED_MOTION_QUERY } from '../../animations/motion';
import { useMediaQuery } from '../../animations/useMediaQuery';

const ShaderBackground = lazy(() => import('../three/ShaderBackground'));
const TorusKnotScene = lazy(() => import('../three/TorusKnotScene'));

type ShaderBackdropProps = {
  showKnot?: boolean;
};

export default function ShaderBackdrop({ showKnot = false }: ShaderBackdropProps) {
  /** WebGL stays on desktop/motion-friendly devices; mobile gets a static gradient. */
  const enhanced = useMediaQuery(ENHANCED_MOTION_QUERY);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className={
          enhanced ? 'absolute inset-0 opacity-45' : 'showcase-glow absolute inset-0 opacity-30'
        }
      >
        {enhanced ? (
          <Suspense fallback={null}>
            <ShaderBackground />
          </Suspense>
        ) : null}
      </div>
      <div
        className={`absolute inset-0 bg-background/55 ${enhanced ? 'backdrop-blur-[6px]' : ''}`}
      />
      {showKnot && enhanced ? (
        <div className="absolute right-[-10vw] top-[8vh] h-[52vw] max-h-[540px] w-[52vw] max-w-[540px] opacity-30 mix-blend-screen">
          <Suspense fallback={null}>
            <TorusKnotScene />
          </Suspense>
        </div>
      ) : null}
    </div>
  );
}
