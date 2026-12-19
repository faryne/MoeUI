// Only the displayed HTML is indented. The static preview uses the original React output.
export function formatHtml(html: string) {
  const tokens = html.match(/<!--[^]*?-->|<[^>]+>|[^<]+/g) ?? [];
  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  let depth = 0;
  return tokens.map(token => {
    if (token.startsWith('</')) depth = Math.max(depth - 1, 0);
    const line = `${'  '.repeat(depth)}${token}`;
    const tag = /^<([\w-]+)/.exec(token)?.[1];
    if (tag && !voidTags.test(tag) && !token.endsWith('/>')) depth++;
    return line;
  }).join('\n');
}

