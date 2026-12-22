import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a referenced DOM element is currently intersecting the viewport
 * so heavy requestAnimationFrame Canvas loops pause automatically off-screen.
 *
 * @param {number} [threshold=0.05]
 * @returns {{ ref: import('react').RefObject<HTMLElement>, isInView: boolean }}
 */
export function useInViewPause(threshold = 0.05) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsInView(entry.isIntersecting));
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}
