import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../../../animations/motion';

export function splitIntoLines(text: string, lineCount = 2): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= lineCount) return [text];

  const perLine = Math.ceil(words.length / lineCount);
  const lines: string[] = [];
  for (let index = 0; index < words.length; index += perLine) {
    lines.push(words.slice(index, index + perLine).join(' '));
  }
  return lines;
}

export default function LineReveal({ lines }: { lines: readonly string[] }) {
  const reduced = prefersReducedMotion();

  return (
    <>
      {lines.map((line, index) => (
        <span key={`${index}-${line}`} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reduced ? false : { y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: reduced ? 0 : 0.85,
              delay: reduced ? 0 : index * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
            {index < lines.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </>
  );
}
