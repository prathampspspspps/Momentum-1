import katex from 'katex';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderLatex(tex: string, displayMode = false): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return `<code>${escapeHtml(tex)}</code>`;
  }
}

/**
 * Renders prose containing $$...$$ display math and $...$ inline math safely.
 */
export function renderRichMath(text: string): string {
  if (!text) return '';
  const source = String(text);

  // Split first by display math $$...$$
  const displayParts = source.split(/(\$\$[\s\S]+?\$\$)/g);
  return displayParts
    .map((part) => {
      if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
        return renderLatex(part.slice(2, -2).trim(), true);
      }
      // Split by inline math $...$
      const inlineParts = part.split(/(\$[^$\n]+?\$)/g);
      return inlineParts
        .map((seg) => {
          if (seg.startsWith('$') && seg.endsWith('$') && seg.length > 2) {
            return renderLatex(seg.slice(1, -1).trim(), false);
          }
          return escapeHtml(seg).replace(/\n/g, '<br />');
        })
        .join('');
    })
    .join('');
}
