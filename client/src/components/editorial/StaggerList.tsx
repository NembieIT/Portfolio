import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type StaggerItem = {
  key: string;
  content: ReactNode;
};

type StaggerListProps = {
  items: readonly StaggerItem[];
  className?: string;
  itemClassName?: string;
};

export default function StaggerList({
  items,
  className = '',
  itemClassName = '',
}: StaggerListProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduced ? 0 : 0.08 } },
      }}
    >
      {items.map((item) => (
        <motion.div
          key={item.key}
          className={itemClassName}
          variants={{
            hidden: { opacity: 0, y: reduced ? 0 : 18 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          {item.content}
        </motion.div>
      ))}
    </motion.div>
  );
}
