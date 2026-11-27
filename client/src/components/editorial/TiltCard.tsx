import { animated, to, useSpring } from '@react-spring/web';
import type { PointerEvent, ReactNode } from 'react';
import { FINE_POINTER_MOTION_QUERY } from '../../animations/motion';
import { useMediaQuery } from '../../animations/useMediaQuery';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
};

export default function TiltCard({ children, className = '' }: TiltCardProps) {
  const enhanced = useMediaQuery(FINE_POINTER_MOTION_QUERY);
  const [{ rotateX, rotateY }, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    config: { mass: 1, tension: 260, friction: 26 },
  }));

  const transform = to(
    [rotateX, rotateY],
    (x: number, y: number) => `perspective(1000px) rotateX(${x}deg) rotateY(${y}deg)`,
  );

  if (!enhanced) return <div className={className}>{children}</div>;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    void api.start({ rotateX: -y * 8, rotateY: x * 10 });
  };

  const handleLeave = () => {
    void api.start({ rotateX: 0, rotateY: 0 });
  };

  return (
    <animated.div
      className={className}
      style={{ transform, willChange: 'transform' }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </animated.div>
  );
}
