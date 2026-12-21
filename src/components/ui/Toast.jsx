import { AnimatePresence, motion } from 'framer-motion';

/**
 * Lightweight floating feedback toast anchored bottom-center.
 * Uses GPU-only opacity & transform transitions via Framer Motion.
 *
 * @param {{ message: string | null }} props
 */
export default function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-accent bg-[#1B1B20] px-4 py-2 font-mono text-xs text-ink shadow-xl"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
