import { LottieLight } from 'lottie-react';
import cue from '../../animations/scrollCue.json';
import { prefersReducedMotion } from '../../animations/motion';

export default function ScrollCue() {
  if (prefersReducedMotion()) {
    return (
      <span aria-hidden="true" className="font-code-md text-code-md text-primary">
        ↓
      </span>
    );
  }

  return (
    <div aria-hidden="true" className="h-14 w-14 shrink-0">
      <LottieLight src={cue} loop autoplay className="h-full w-full" />
    </div>
  );
}
