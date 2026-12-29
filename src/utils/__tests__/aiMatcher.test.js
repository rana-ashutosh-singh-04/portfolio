import { describe, expect, it } from 'vitest';
import { matchAiResponse } from '../aiMatcher.js';
import { AI_KNOWLEDGE } from '../../data/aiKnowledge.js';

describe('matchAiResponse', () => {
  it('matches tech stack queries', () => {
    const reply = matchAiResponse("Summarize Rana's tech stack");
    expect(reply).toContain('Java (Primary)');
    expect(reply).toContain('React.js');
  });

  it('matches project queries for Zerodha Clone', () => {
    const reply = matchAiResponse('Tell me about the Zerodha Clone');
    expect(reply).toContain('Zerodha Clone');
    expect(reply).toContain('WanderLust');
    expect(reply).toContain('Finova');
  });

  it('matches DSA and CodeVita queries case-insensitively', () => {
    const reply = matchAiResponse('WHAT ABOUT CODEVITA & DSA?');
    expect(reply).toContain('500+');
    expect(reply).toContain('25+');
  });

  it('matches hiring / education queries', () => {
    const reply = matchAiResponse('Why hire Rana?');
    expect(reply).toContain('Ramraj Technology Solutions');
    expect(reply).toContain('7.3 CGPA');
  });

  it('returns fallback reply for unknown or empty queries', () => {
    expect(matchAiResponse('tell me a random joke')).toBe(AI_KNOWLEDGE.fallbackReply);
    expect(matchAiResponse('   ')).toBe(AI_KNOWLEDGE.fallbackReply);
  });
});
