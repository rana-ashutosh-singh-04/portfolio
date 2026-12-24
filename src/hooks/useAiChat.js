import { useEffect, useRef, useState } from 'react';
import { AI_KNOWLEDGE } from '../data/aiKnowledge.js';
import { matchAiResponse } from '../utils/aiMatcher.js';

/**
 * Manages conversation state and simulated word-by-word streaming replies
 * for the "Ask Ashutosh AI" assistant.
 *
 * Future hook: replace `matchAiResponse(clean)` with an async fetch() call
 * to a real LLM backend endpoint returning streamed tokens.
 */
export function useAiChat() {
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', text: AI_KNOWLEDGE.welcomeMessage }
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef(null);

  const stopStream = () => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => () => stopStream(), []);

  const sendMessage = (rawQuery) => {
    const clean = String(rawQuery || '').trim();
    if (!clean) return;

    stopStream();
    const fullReply = matchAiResponse(clean);
    const words = fullReply.split(' ');
    const userMsgId = `u-${Date.now()}`;
    const botMsgId = `a-${Date.now() + 1}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', text: clean },
      { id: botMsgId, role: 'assistant', text: '' }
    ]);
    setIsStreaming(true);

    let index = 0;
    streamTimerRef.current = setInterval(() => {
      index += 1;
      const chunk = words.slice(0, index).join(' ');
      setMessages((prev) =>
        prev.map((m) => (m.id === botMsgId ? { ...m, text: chunk } : m))
      );
      if (index >= words.length) {
        stopStream();
      }
    }, 28);
  };

  return { messages, isStreaming, sendMessage };
}
