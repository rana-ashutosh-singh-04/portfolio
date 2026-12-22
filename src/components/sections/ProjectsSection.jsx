import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import Button from '../ui/Button.jsx';
import ProjectCapabilityCard from './ProjectCapabilityCard.jsx';

/**
 * Section 04 — Featured Technical Projects Showcase.
 * Pairs Sums Lab whitespace clarity with Google Flow-style capability switcher cards.
 */
export default function ProjectsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('Architecture');

  const project = PROJECTS[activeIdx];

  const handleSelectProject = (idx) => {
    setActiveIdx(idx);
    setActiveTab('Architecture');
  };

  const handlePrev = () => {
    handleSelectProject((activeIdx - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    handleSelectProject((activeIdx + 1) % PROJECTS.length);
  };

  return (
    <SectionContainer id="projects" chapter="04">
      <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            04 · CAPABILITY SWITCHER
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            Featured{' '}
            <span className="font-serif font-normal italic text-accent">Production</span>{' '}
            Builds.
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-ink-muted">
            0{activeIdx + 1} / 0{PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong bg-surface text-ink transition-transform hover:scale-105 hover:border-accent"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong bg-surface text-ink transition-transform hover:scale-105 hover:border-accent"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1.15fr]">
        {/* Left column: Project selector pills + summary card */}
        <div className="flex flex-col">
          <div className="mb-4 flex flex-wrap gap-2">
            {PROJECTS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectProject(idx)}
                  className={`rounded-full border px-3.5 py-2 font-mono text-xs transition-colors ${
                    isActive
                      ? 'border-accent bg-accent font-semibold text-bg'
                      : 'border-border bg-surface text-ink-muted hover:border-accent hover:text-ink'
                  }`}
                >
                  0{idx + 1} · {item.name}
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[340px] flex-1 flex-col justify-between rounded-[20px] border border-border-strong bg-surface p-7">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                PROJECT 0{activeIdx + 1} · PRODUCTION BUILD
              </span>
              <h3 className="mt-2.5 mb-3 font-display text-3xl font-bold tracking-tight">
                {project.name}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-ink-muted">
                {project.summary}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-accent/55 bg-accent/15 px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button
                size="sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              {project.liveUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Google Flow capability switcher */}
        <ProjectCapabilityCard
          project={project}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />
      </div>
    </SectionContainer>
  );
}
