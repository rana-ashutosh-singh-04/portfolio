import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import Button from '../ui/Button.jsx';

/**
 * Inline Resume Preview Card styled like an editorial callout block.
 * Links straight to static `/resume.pdf` so the user's exact ATS PDF
 * is viewed and downloaded byte-for-byte without re-formatting.
 *
 * @param {{ onDownload: () => void, onPreview: () => void }} props
 */
export default function ResumePreviewCard({ onDownload, onPreview }) {
  const { education, resume, fullName } = PROFILE;

  return (
    <div className="rounded-[20px] border border-border-strong bg-surface p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="mb-3.5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          RÉSUMÉ · 2026
        </span>
        <span className="rounded-full border border-accent-green/35 px-2 py-0.5 font-mono text-[10px] text-accent-green">
          {resume.badge}
        </span>
      </div>

      <div className="rounded-[14px] border border-border bg-[#0F0F12] p-4">
        <div className="mb-3 flex items-start justify-between gap-2.5 border-b border-border pb-3">
          <div>
            <strong className="font-display text-[15px] tracking-wide uppercase">
              {fullName}
            </strong>
            <p className="mt-0.5 text-xs text-ink-muted">
              B.Tech CSE ({education.duration}) · {education.university}
            </p>
          </div>
          <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px]">
            CGPA {education.cgpa}
          </span>
        </div>

        <div className="grid gap-2 text-xs text-ink-muted">
          {resume.summaryLines.map((line) => (
            <div key={line.tag} className="flex gap-2">
              <span className="w-14 shrink-0 font-mono text-[10px] text-accent">
                {line.tag}
              </span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex gap-2.5">
        <Button size="sm" className="flex-1" onClick={onPreview}>
          <span>View in Browser</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={onDownload}
        >
          <span>Download PDF</span>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
