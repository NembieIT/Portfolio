import type { ReactNode } from 'react';
import { useInView } from '../../animations/useInView';

type RevealVariant = 'up' | 'left' | 'scale';

const HIDDEN_STATES: Record<RevealVariant, string> = {
  up: 'translate-y-8',
  left: '-translate-x-10',
  scale: 'scale-[0.96]',
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const hidden = isInView ? '' : HIDDEN_STATES[variant];

  return (
    <div
      ref={ref}
      className={`transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        isInView ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : `opacity-0 ${hidden}`
      } ${className}`}
      style={{
        transitionDelay: isInView ? `${delay}ms` : '0ms',
        willChange: isInView ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}
