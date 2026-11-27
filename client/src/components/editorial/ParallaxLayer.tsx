import type { ReactNode } from 'react';

type ParallaxLayerProps = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

export default function ParallaxLayer({
  children,
  speed = 0.1,
  className = '',
}: ParallaxLayerProps) {
  return (
    <div data-parallax={speed} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
