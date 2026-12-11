import { SITE_ORIGIN } from '../site-routes.js';

// Pages marked data-static-page are finished markup: the content build leaves
// them as written, and their text versions come from the page itself.
export const isStaticPage = html => /<html\b[^>]*\bdata-static-page\b/.test(html);

const entities = { amp: '&', quot: '"', '#39': "'", apos: "'", lt: '<', gt: '>', nbsp: ' ' };
const decode = text => text
  .replace(/&(amp|quot|#39|apos|lt|gt|nbsp);/g, (_, name) => entities[name])
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
const inline = html => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// Convert a page's <main> into Markdown: headings, paragraphs, lists, fees,
// questions and answers, and every link, with links made absolute.
export function staticPageMarkdown(html, path) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  if (!main) throw new Error(`${path}: no <main> to describe`);
  const blocks = { h1: '# ', h2: '## ', h3: '### ', h4: '#### ', p: '', li: '- ', dt: '', dd: '' };
  const body = main
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(figure|picture|svg|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<span\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/\s+/g, ' ')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => {
      const text = inline(label);
      if (!text) return '';
      const url = new URL(decode(href), SITE_ORIGIN + path);
      // Email addresses and phone numbers read as themselves; web links stay links.
      return url.protocol === 'https:' ? `[${text}](${url.href})` : text;
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, text) => `**${inline(text)}**`)
    .replace(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi, (_, term, detail) => `\n\n- **${inline(term)}**: ${inline(detail)}\n\n`)
    .replace(/<(h[1-4]|p|li)\b[^>]*>/gi, (_, tag) => `\n\n${blocks[tag.toLowerCase()]}`)
    .replace(/<\/(h[1-4]|p|li|ul|ol|dl|div|section|blockquote)>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .split('\n').map(line => decode(line).replace(/[ \t]+/g, ' ').trim()).join('\n')
    .replace(/^(#{1,4} |- )\s+/gm, '$1')
    .replace(/^(#{1,4}|-)\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  // Start at the H1 (labels above it are decoration) and keep list items on
  // consecutive lines, like any Markdown list.
  return `${body.slice(body.search(/^# /m)).replace(/^(- .*)\n\n(?=- )/gm, '$1\n')}\n`;
}
