/**
 * Escapes HTML special characters before applying syntax highlighting tokens.
 * @param {string} raw
 * @returns {string}
 */
function escapeHtml(raw) {
  return raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const TOKEN_REGEX =
  /(".*?")|\b(package|public|class|private|final|return|new|export|const|open)\b|\b(String|AboutRana|double|var)\b|\b(7\.3|500\+|2024|2028|2026|5)\b/g;

/**
 * Single-pass tokenizer that converts a line of Java/JSON/JS/Bash source
 * into syntax-highlighted HTML tokens without re-matching HTML attributes.
 *
 * @param {string} line
 * @returns {string}
 */
export function highlightLine(line) {
  const escaped = escapeHtml(line);
  if (/^\s*(\/\/|#)/.test(escaped)) {
    return `<span style="color:var(--syn-cmt);font-style:italic">${escaped}</span>`;
  }
  return escaped.replace(TOKEN_REGEX, (match, str, kw, type, num) => {
    if (str) return `<span style="color:var(--syn-str)">${str}</span>`;
    if (kw) return `<span style="color:var(--syn-kw)">${kw}</span>`;
    if (type) return `<span style="color:var(--syn-type)">${type}</span>`;
    if (num) return `<span style="color:var(--syn-num)">${num}</span>`;
    return match;
  });
}
