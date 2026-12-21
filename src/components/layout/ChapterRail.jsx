import { CHAPTERS } from '../../data/navigation.js';

/**
 * Minimal fixed right-hand chapter index rail (01..09).
 * Hidden below desktop breakpoints to keep mobile uncluttered.
 *
 * @param {{ activeChapter: string, onNavigate: (href: string) => void }} props
 */
export default function ChapterRail({ activeChapter, onNavigate }) {
  return (
    <aside
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
      aria-label="Section chapter index"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeChapter;
        return (
          <a
            key={chapter.id}
            href={chapter.href}
            title={`${chapter.id} ${chapter.title}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(chapter.href);
            }}
            className={`flex h-5 w-7 items-center justify-center border-r-2 font-mono text-[10px] transition-all duration-200 ${
              isActive
                ? '-translate-x-0.5 border-accent text-accent'
                : 'border-border text-ink-dim hover:border-accent hover:text-accent'
            }`}
          >
            {chapter.id}
          </a>
        );
      })}
    </aside>
  );
}
