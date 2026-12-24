import { AI_KNOWLEDGE } from '../data/aiKnowledge.js';

/**
 * Pure, deterministic keyword matcher over the structured resume knowledge base.
 * Easily unit-testable in Vitest and replaceable with a real LLM API adapter.
 *
 * @param {string} query - Raw user message
 * @returns {string} Matched response text
 */
export function matchAiResponse(query) {
  const normalized = String(query || '').trim().toLowerCase();
  if (!normalized) return AI_KNOWLEDGE.fallbackReply;

  const hit = AI_KNOWLEDGE.entries.find((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword))
  );

  return hit ? hit.reply : AI_KNOWLEDGE.fallbackReply;
}
