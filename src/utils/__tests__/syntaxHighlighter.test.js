import { describe, expect, it } from 'vitest';
import { highlightLine } from '../syntaxHighlighter.js';

describe('highlightLine', () => {
  it('highlights comment lines cleanly', () => {
    const out = highlightLine('// Career objective');
    expect(out).toContain('var(--syn-cmt)');
    expect(out).toContain('// Career objective');
  });

  it('highlights Java keywords and strings without corrupting HTML attributes', () => {
    const out = highlightLine('public class AboutRana { String name = "Rana"; }');
    expect(out).toContain('<span style="color:var(--syn-kw)">public</span>');
    expect(out).toContain('<span style="color:var(--syn-kw)">class</span>');
    expect(out).toContain('<span style="color:var(--syn-str)">"Rana"</span>');
    expect(out).not.toContain('class="tok-');
    expect(out).not.toMatch(/style="[^"]*<span/);
  });

  it('escapes raw HTML characters safely', () => {
    const out = highlightLine('const tag = "<script>";');
    expect(out).toContain('&lt;script&gt;');
    expect(out).not.toContain('<script>');
  });
});
