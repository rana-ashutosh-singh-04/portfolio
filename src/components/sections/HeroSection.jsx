import { ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import Button from '../ui/Button.jsx';
import ResumePreviewCard from './ResumePreviewCard.jsx';
import StatsStrip from './StatsStrip.jsx';

/**
 * Section 01 — Clean Editorial Hero, Dual CTAs, Exact Resume PDF Card & Stats Strip.
 *
 * @param {{ onNavigate: (href: string) => void, onShowToast: (msg: string) => void }} props
 */
export default function HeroSection({ onNavigate, onShowToast }) {
  const { pdfPath, downloadFileName } = PROFILE.resume;

  const handlePreviewResume = () => {
    window.open(pdfPath, '_blank', 'noopener,noreferrer');
    onShowToast('Opening exact ATS resume PDF in a new tab');
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = downloadFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    onShowToast(`Downloading ${downloadFileName}`);
  };

  return (
    <SectionContainer id="hero" chapter="01" className="pt-14 pb-20 md:pt-20 md:pb-24">
      {/* Top Availability Pill + Eyebrow */}
      <div className="mb-9 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-[13px] text-ink">
          <span className="h-2 w-2 animate-pulse rounded-full bg-accent-green" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          01 · {PROFILE.location} · PORTFOLIO V1
        </span>
      </div>

      {/* Asymmetric Split Grid */}
      <div className="grid grid-cols-1 items-center gap-11 lg:grid-cols-[1.35fr_0.95fr]">
        <div>
          <h1 className="font-display text-[clamp(3rem,6.2vw,5.1rem)] font-bold leading-[0.96] tracking-[-0.03em]">
            {PROFILE.firstName}
            <br />
            <span>{PROFILE.lastName}</span>
            <span className="ml-2 font-serif text-[clamp(2.6rem,5vw,4.2rem)] font-normal italic text-accent">
              engineer.
            </span>
          </h1>

          <p className="mt-5 mb-3 text-lg text-ink-muted">
            {PROFILE.role}
          </p>

          <p className="mb-7 max-w-[560px] text-base text-ink-muted">
            {PROFILE.headlineLead}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#projects');
              }}
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button variant="ghost" onClick={handlePreviewResume}>
              <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Preview / Download Resume</span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px]">
                PDF
              </span>
            </Button>
          </div>
        </div>

        <ResumePreviewCard
          onPreview={handlePreviewResume}
          onDownload={handleDownloadResume}
        />
      </div>

      <StatsStrip />
    </SectionContainer>
  );
}
