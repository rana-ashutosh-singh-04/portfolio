import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AI_KNOWLEDGE } from '../../data/aiKnowledge.js';
import { useAiChat } from '../../hooks/useAiChat.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import ChatMessageBubble from './ChatMessageBubble.jsx';

/**
 * Section 07 — "Ask Ashutosh AI" Conversational Knowledge Base.
 * Centered Gemini/Claude-style dark composer with quick-start suggestion pills
 * and simulated word-by-word streaming responses.
 */
export default function AskAiSection() {
  const { messages, isStreaming, sendMessage } = useAiChat();
  const [input, setInput] = useState('');
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <SectionContainer id="ask-ai" chapter="07" width="narrow">
      <div className="mb-8 text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-accent to-[#FF9B66] font-display font-bold text-bg"
        >
          RA
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          07 · INTERACTIVE KNOWLEDGE BASE
        </span>
        <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em]">
          Ask{' '}
          <span className="font-serif font-normal italic text-accent">Ashutosh AI</span>{' '}
          anything.
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Powered by a deterministic client-side resume knowledge engine (LLM API-hook ready).
        </p>
      </div>

      <div className="rounded-[22px] border border-border-strong bg-surface p-5">
        <div
          ref={logRef}
          aria-live="polite"
          className="mb-4 flex max-h-[320px] flex-col gap-3.5 overflow-y-auto px-1 pb-2"
        >
          {messages.map((msg, idx) => (
            <ChatMessageBubble
              key={msg.id}
              role={msg.role}
              text={msg.text}
              isTyping={isStreaming && idx === messages.length - 1}
            />
          ))}
        </div>

        {/* Quick-Start Suggestion Pills */}
        <div className="mb-3.5 flex flex-wrap gap-2">
          {AI_KNOWLEDGE.quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-border bg-[#0E0E11] px-3.5 py-1.5 text-xs text-ink-muted transition-colors hover:border-accent hover:text-ink"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Composer */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 rounded-full border border-border-strong bg-[#0B0B0D] py-1.5 pl-4 pr-1.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, CGPA, internship, or TCS CodeVita prep..."
            aria-label="Ask Ashutosh AI"
            autoComplete="off"
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-dim"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-bg transition-transform hover:scale-105"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </form>
      </div>
    </SectionContainer>
  );
}
