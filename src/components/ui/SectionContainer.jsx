import { motion } from 'framer-motion';

const WIDTH_CLASSES = {
  default: 'max-w-[1180px]',
  wide: 'max-w-[1300px]',
  narrow: 'max-w-[840px]'
};

/**
 * Consistent editorial section wrapper with chapter tracking attribute
 * and optional GPU-only entrance reveal.
 *
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.chapter - Two-digit chapter id ('01'..'09')
 * @param {'default' | 'wide' | 'narrow'} [props.width='default']
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export default function SectionContainer({
  id,
  chapter,
  width = 'default',
  className = '',
  children
}) {
  return (
    <section
      id={id}
      data-section={chapter}
      className={`relative border-b border-border py-20 md:py-28 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto px-6 ${WIDTH_CLASSES[width]}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
