import { useCallback, useRef, useState } from 'react';
import { CHAPTERS } from './data/navigation.js';
import { useLenisScroll } from './hooks/useLenisScroll.js';
import Navbar from './components/layout/Navbar.jsx';
import ChapterRail from './components/layout/ChapterRail.jsx';
import SectionContainer from './components/ui/SectionContainer.jsx';
import Toast from './components/ui/Toast.jsx';
import HeroSection from './components/sections/HeroSection.jsx';
import IdeSection from './components/sections/IdeSection.jsx';
import OsSkillsSection from './components/sections/OsSkillsSection.jsx';
import ProjectsSection from './components/sections/ProjectsSection.jsx';
import DsaSection from './components/sections/DsaSection.jsx';
import TimelineSection from './components/sections/TimelineSection.jsx';
import AskAiSection from './components/sections/AskAiSection.jsx';
import MiniGameSection from './components/sections/MiniGameSection.jsx';

/**
 * Root application shell (Phase 3, Step 9: feat/09-mini-game).
 * Chapter 09 (Contact & Footer) completes Phase 3 on the next branch.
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
        <HeroSection onNavigate={scrollToHref} onShowToast={showToast} />
        <IdeSection onShowToast={showToast} />
        <OsSkillsSection />
        <ProjectsSection />
        <DsaSection />
        <TimelineSection />
        <AskAiSection />
        <MiniGameSection onShowToast={showToast} />

        {CHAPTERS.slice(8).map((chapter) => (
          <SectionContainer
            key={chapter.id}
            id={chapter.href.slice(1)}
            chapter={chapter.id}
          >
            <div className="flex min-h-[36vh] flex-col items-start justify-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Chapter {chapter.id} · Layout Slot Ready
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                {chapter.title}
              </h2>
              <p className="max-w-xl text-sm text-ink-muted">
                Placeholder slot awaiting its dedicated Phase 3 feature branch.
              </p>
            </div>
          </SectionContainer>
        ))}
      </main>

      <Toast message={toastMessage} />
    </div>
  );
}
