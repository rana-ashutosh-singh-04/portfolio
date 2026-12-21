import { PROFILE } from '../../data/profile.js';
import { useIdeWorkspace } from '../../hooks/useIdeWorkspace.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import IdeSidebar from './IdeSidebar.jsx';
import IdeEditorPane from './IdeEditorPane.jsx';

/**
 * Section 02 — Full-Viewport Interactive VS Code IDE Workspace.
 *
 * @param {{ onShowToast: (msg: string) => void }} props
 */
export default function IdeSection({ onShowToast }) {
  const ide = useIdeWorkspace(onShowToast);
  const lineCount = ide.activeFileData.raw.split('\n').length;

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast(`${label} copied to clipboard`);
    } catch {
      onShowToast(`Unable to copy ${label}`);
    }
  };

  return (
    <SectionContainer
      id="ide"
      chapter="02"
      width="wide"
      className="bg-gradient-to-b from-surface/35 to-transparent"
    >
      <div className="mb-11 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            02 · INTERACTIVE WORKSPACE
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            Step inside my{' '}
            <span className="font-serif font-normal italic text-accent">VS Code</span>{' '}
            environment.
          </h2>
        </div>
        <p className="max-w-[440px] text-[15px] text-ink-muted">
          Click files in the Explorer, switch Activity Bar views, close tabs, or use quick-open to inspect my background, coursework, stack config, and CLI links.
        </p>
      </div>

      <div
        role="region"
        aria-label="Interactive VS Code Workspace"
        className="flex min-h-[590px] flex-col overflow-hidden rounded-2xl border border-border-strong bg-[#18181B] shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
      >
        {/* Title Bar */}
        <div className="grid h-11 grid-cols-[auto_1fr] items-center gap-3 border-b border-border bg-[#111114] px-4 md:grid-cols-[120px_1fr_180px]">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          </div>

          <div className="mx-auto flex w-full max-w-[520px] items-center gap-2 rounded-lg border border-border bg-[#1B1B20] px-2.5 py-1">
            <span className="font-mono text-[11px] text-accent">⌘P</span>
            <input
              type="text"
              value={ide.searchQuery}
              onChange={(e) => ide.handleSearchChange(e.target.value)}
              placeholder="rana-ashutosh-portfolio — filter files..."
              aria-label="Quick open file filter"
              className="w-full bg-transparent font-mono text-xs text-ink outline-none placeholder:text-ink-dim"
            />
          </div>

          <div className="hidden text-right font-mono text-[11px] text-ink-dim md:block">
            Dark Modern · Java / MERN
          </div>
        </div>

        {/* Body */}
        <div className="grid min-h-[510px] flex-1 grid-cols-[44px_1fr] md:grid-cols-[48px_250px_1fr]">
          <IdeSidebar
            sidebarView={ide.sidebarView}
            onChangeView={ide.setSidebarView}
            fileNames={ide.fileNames}
            activeFile={ide.activeFile}
            onOpenFile={ide.openFile}
          />
          <IdeEditorPane
            openTabs={ide.openTabs}
            activeFile={ide.activeFile}
            activeFileData={ide.activeFileData}
            onOpenFile={ide.openFile}
            onCloseTab={ide.closeTab}
            onCopyFile={() => copyText(ide.activeFileData.raw, ide.activeFile)}
            onCopyEmail={() => copyText(PROFILE.email, 'Email')}
          />
        </div>

        {/* Status Bar */}
        <div className="flex h-7 items-center justify-between border-t border-border bg-[#101013] px-4 font-mono text-[11px] text-ink-muted">
          <div className="flex gap-4">
            <span>⎇ main*</span>
            <span>✓ 0 Errors</span>
            <span className="hidden sm:inline">Java / MERN</span>
          </div>
          <div className="flex gap-4">
            <span>
              {lineCount} lines · {ide.activeFile}
            </span>
            <span className="hidden sm:inline">UTF-8</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
