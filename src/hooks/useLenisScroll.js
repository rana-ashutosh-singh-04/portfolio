import { useEffect, useState } from 'react';
import Lenis from 'lenis';

/**
 * Initializes Lenis smooth inertia scrolling (respecting prefers-reduced-motion)
 * and tracks overall scroll progress plus the currently visible chapter id.
 *
 * @returns {{ scrollProgress: number, activeChapter: string, scrollToHref: (href: string) => void }}
 */
export function useLenisScroll() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('01');
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let rafId = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      setLenisInstance(lenis);

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sections = Array.from(document.querySelectorAll('section[data-section]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.dataset.section);
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  const scrollToHref = (href) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -60 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { scrollProgress, activeChapter, scrollToHref };
}
