/**
 * Single message bubble inside the "Ask Ashutosh AI" conversation stream.
 *
 * @param {{ role: 'user' | 'assistant', text: string, isTyping?: boolean }} props
 */
export default function ChatMessageBubble({ role, text, isTyping = false }) {
  const isUser = role === 'user';

  return (
    <div className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        aria-hidden="true"
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[10px] ${
          isUser ? 'bg-accent font-bold text-bg' : 'bg-[#232329] text-ink'
        }`}
      >
        {isUser ? 'YOU' : 'AI'}
      </div>

      <div
        className={`max-w-[82%] rounded-2xl border px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'border-accent/35 bg-accent/15 text-ink'
            : 'border-border bg-[#0E0E11] text-ink-muted'
        }`}
      >
        {text || (isTyping ? <span className="font-mono text-xs text-ink-dim">thinking...</span> : null)}
      </div>
    </div>
  );
}
