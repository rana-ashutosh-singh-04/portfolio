import { FolderOpen, GitBranch, Blocks } from 'lucide-react';
import { IDE_FILES, IDE_SIDEBAR_PANELS } from '../../data/ideFiles.js';

const SIDEBAR_TITLES = {
  explorer: 'EXPLORER · RANA-PORTFOLIO',
  git: 'SOURCE CONTROL · MAIN*',
  extensions: 'EXTENSIONS · RUNTIME STACK'
};

/**
 * VS Code left Activity Bar + top-anchored sidebar panel (Explorer, Git, Extensions).
 * Uses `mt-auto` on the objective card so the file tree stays flush under the header.
 *
 * @param {object} props
 * @param {'explorer' | 'git' | 'extensions'} props.sidebarView
 * @param {(view: 'explorer' | 'git' | 'extensions') => void} props.onChangeView
 * @param {string[]} props.fileNames
 * @param {string} props.activeFile
 * @param {(file: string) => void} props.onOpenFile
 */
export default function IdeSidebar({
  sidebarView,
  onChangeView,
  fileNames,
  activeFile,
  onOpenFile
}) {
  const activityItems = [
    { id: 'explorer', label: 'Explorer', Icon: FolderOpen },
    { id: 'git', label: 'Source Control (main*)', Icon: GitBranch },
    { id: 'extensions', label: 'Extensions / Stack', Icon: Blocks }
  ];

  return (
    <>
      <div className="flex flex-col items-center gap-2.5 border-r border-border bg-[#111114] pt-3" aria-label="IDE Activity Bar">
        {activityItems.map(({ id, label, Icon }) => {
          const active = sidebarView === id;
          return (
            <button
              key={id}
              type="button"
              title={label}
              aria-label={label}
              onClick={() => onChangeView(id)}
              className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                active
                  ? 'bg-accent/15 text-accent'
                  : 'text-ink-dim hover:bg-accent/10 hover:text-ink'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </button>
          );
        })}
      </div>

      <aside className="hidden flex-col border-r border-border bg-[#141417] p-3 md:flex">
        <div className="flex flex-col gap-1">
          <div className="px-2 pb-2 font-mono text-[10px] tracking-[0.08em] text-ink-dim">
            {SIDEBAR_TITLES[sidebarView]}
          </div>

          {sidebarView === 'explorer' && (
            <div>
              <div className="px-2 py-1 font-mono text-xs text-ink-muted">▾ src/</div>
              {fileNames.map((file) => {
                const meta = IDE_FILES[file];
                const isActive = file === activeFile;
                return (
                  <button
                    key={file}
                    type="button"
                    onClick={() => onOpenFile(file)}
                    className={`mt-0.5 flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                      isActive
                        ? 'bg-accent/15 text-ink'
                        : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                    }`}
                  >
                    <span className={`w-5 text-center text-[10px] font-bold ${meta.badgeClass}`}>
                      {meta.badge}
                    </span>
                    <span className="truncate">{file}</span>
                  </button>
                );
              })}
            </div>
          )}

          {(sidebarView === 'git' || sidebarView === 'extensions') && (
            <div className="grid gap-2 px-1">
              {IDE_SIDEBAR_PANELS[sidebarView].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-[#0E0E11] px-2.5 py-2"
                >
                  <span className="block font-mono text-[10px] text-accent">{item.label}</span>
                  <strong className="font-mono text-xs text-ink">{item.value}</strong>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-auto pt-4">
          <div className="rounded-lg border border-border bg-[#0E0E11] p-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
              Active Objective
            </span>
            <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
              Targeting SWE Internships &amp; Full-Time Roles · TCS CodeVita 2026
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
