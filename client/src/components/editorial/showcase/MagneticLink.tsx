import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FINE_POINTER_MOTION_QUERY } from '../../../animations/motion';
import { useMediaQuery } from '../../../animations/useMediaQuery';

const MotionLink = motion.create(Link);

type MagneticLinkProps = {
  to: string;
  children: ReactNode;
  className?: string;
};

export default function MagneticLink({ to, children, className = '' }: MagneticLinkProps) {
  const enhanced = useMediaQuery(FINE_POINTER_MOTION_QUERY);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  if (!enhanced) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <MotionLink
      to={to}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </MotionLink>
  );
}
