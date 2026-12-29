import { X } from 'lucide-react';
import { IDE_FILES } from '../../data/ideFiles.js';
import { highlightLine } from '../../utils/syntaxHighlighter.js';
import Button from '../ui/Button.jsx';

/**
 * VS Code editor pane with closeable tabs, breadcrumb bar, line-numbered
 * single-pass syntax-highlighted code viewer, and copy quick actions.
 *
 * @param {object} props
 * @param {string[]} props.openTabs
 * @param {string} props.activeFile
 * @param {{ raw: string }} props.activeFileData
 * @param {(file: string) => void} props.onOpenFile
 * @param {(file: string) => void} props.onCloseTab
 * @param {() => void} props.onCopyFile
 * @param {() => void} props.onCopyEmail
 */
export default function IdeEditorPane({
  openTabs,
  activeFile,
  activeFileData,
  onOpenFile,
  onCloseTab,
  onCopyFile,
  onCopyEmail
}) {
  const lines = activeFileData.raw.split('\n');

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {/* Tabs */}
      <div
        className="flex overflow-x-auto border-b border-border bg-[#141417]"
        role="tablist"
        aria-label="Open editor tabs"
      >
        {openTabs.map((file) => {
          const meta = IDE_FILES[file];
          const isActive = file === activeFile;
          return (
            <div
              key={file}
              role="tab"
              aria-selected={isActive}
              onClick={() => onOpenFile(file)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border-r border-border border-t-2 px-3.5 py-2.5 font-mono text-xs transition-colors ${
                isActive
                  ? 'border-t-accent bg-[#18181B] text-ink'
                  : 'border-t-transparent text-ink-muted hover:text-ink'
              }`}
            >
              <span className={`text-[10px] font-bold ${meta.badgeClass}`}>{meta.badge}</span>
              <span>{file}</span>
              <button
                type="button"
                aria-label={`Close ${file}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(file);
                }}
                className="rounded p-0.5 opacity-60 hover:bg-white/10 hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-white/5 px-4 py-2 font-mono text-[11px] text-ink-dim">
        rana-portfolio &gt; src &gt; <span className="text-ink-muted">{activeFile}</span>
      </div>

      {/* Line Numbers & Code */}
      <div className="grid max-h-[420px] flex-1 grid-cols-[46px_1fr] overflow-auto py-4">
        <div
          aria-hidden="true"
          className="select-none pr-3.5 text-right font-mono text-xs leading-[1.65] text-ink-dim"
        >
          {lines.map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <pre className="m-0 overflow-x-auto pr-5 font-mono text-[13px] leading-[1.65]">
          <code>
            {lines.map((line, idx) => (
              <div
                key={idx}
                dangerouslySetInnerHTML={{ __html: highlightLine(line) || '&nbsp;' }}
              />
            ))}
          </code>
        </pre>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-[#141417] px-4 py-2.5">
        <span className="font-mono text-[11px] text-ink-muted">
          Ready · Click files in Explorer or switch tabs above
        </span>
        <div className="flex gap-2">
          <Button size="xs" variant="outline" onClick={onCopyFile}>
            Copy File
          </Button>
          <Button size="xs" onClick={onCopyEmail}>
            Copy Email
          </Button>
        </div>
      </div>
    </div>
  );
}
