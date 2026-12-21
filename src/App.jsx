import { useCallback, useRef, useState } from 'react';
import { CHAPTERS } from './data/navigation.js';
import { useLenisScroll } from './hooks/useLenisScroll.js';
import Navbar from './components/layout/Navbar.jsx';
import ChapterRail from './components/layout/ChapterRail.jsx';
import SectionContainer from './components/ui/SectionContainer.jsx';
import Toast from './components/ui/Toast.jsx';
import Button from './components/ui/Button.jsx';

/**
 * Root application shell (Phase 3, Step 1: feat/01-layout-smooth-scroll).
 * Individual sections replace placeholders incrementally on feature branches.
 */
export default function App() {
  const { scrollProgress, activeChapter, scrollToHref } = useLenisScroll();
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2400);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Top scroll progress hairline */}
      <div className="fixed left-0 top-0 z-50 h-0.5 w-full bg-white/5" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-accent to-[#FF9B66] transition-[width] duration-75 ease-linear"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar activeChapter={activeChapter} onNavigate={scrollToHref} />
      <ChapterRail activeChapter={activeChapter} onNavigate={scrollToHref} />

      <main>
        {CHAPTERS.map((chapter) => (
          <SectionContainer
            key={chapter.id}
            id={chapter.href.slice(1)}
            chapter={chapter.id}
          >
            <div className="flex min-h-[40vh] flex-col items-start justify-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Chapter {chapter.id} · Layout Slot Ready
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight">
                {chapter.title}
              </h2>
              <p className="max-w-xl text-sm text-ink-muted">
                Lenis smooth scroll, chapter rail tracking, and reusable primitives are active. This slot will be replaced in its dedicated Phase 3 feature branch.
              </p>
              {chapter.id === '01' && (
                <Button onClick={() => showToast('Toast & UI primitives working cleanly!')}>
                  Test Toast Notification
                </Button>
              )}
            </div>
          </SectionContainer>
        ))}
      </main>

      <Toast message={toastMessage} />
    </div>
  );
}
