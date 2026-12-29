import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';

/**
 * Editorial footer anchored by social profile links and oversized display wordmark.
 */
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border pt-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-5 text-sm">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>

        <span className="font-mono text-[11px] text-ink-muted">
          © {new Date().getFullYear()} {PROFILE.fullName.toUpperCase()} · BUILT WITH REACT &amp; VITE
        </span>
      </div>

      <div
        aria-hidden="true"
        className="select-none text-center font-display text-[clamp(2.6rem,11vw,9rem)] font-bold leading-[0.88] tracking-[-0.04em] text-ink/[0.07]"
      >
        {PROFILE.shortBrand}
      </div>
    </footer>
  );
}
