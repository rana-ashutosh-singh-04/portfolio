import { NAV_LINKS } from '../../data/navigation.js';
import { PROFILE } from '../../data/profile.js';
import Button from '../ui/Button.jsx';

/**
 * Sticky top hairline bento navigation bar with active chapter counter.
 *
 * @param {{ activeChapter: string, onNavigate: (href: string) => void }} props
 */
export default function Navbar({ activeChapter, onNavigate }) {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-[1320px] items-center justify-between gap-4 px-6">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.08em]"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{PROFILE.shortBrand}</span>
          <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] font-normal text-ink-muted">
            {activeChapter} / 09
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-[13px] text-ink-muted lg:flex" aria-label="Primary sections">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-green" aria-hidden="true" />
            <span>SWE &amp; CodeVita &apos;26</span>
          </span>
          <Button
            size="sm"
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Contact
          </Button>
        </div>
      </div>
    </header>
  );
}
