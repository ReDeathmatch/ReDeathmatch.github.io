import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { site } from './prepare.mjs';
import oldAnchors from './legacy-anchors.json' with { type: 'json' };

const manifest = JSON.parse(await readFile('.astro/redm-manifest.json', 'utf8'));
const dest = (route) => join('dist', route, 'index.html');
const esc = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const getHeading = /<h[1-6]\b[^>]*\sid="([^"]+)"[^>]*>/g;

for (const { canonical, legacy, ru } of manifest) {
  const anchors = legacy === null ? [] : oldAnchors[legacy];
  if (!anchors) throw new Error('Legacy route missing from inventory: ' + legacy);
  const target = dest(canonical);
  let page = await readFile(target, 'utf8');
  const contentStart = page.indexOf('sl-markdown-content');
  const headings = [...page.slice(contentStart).matchAll(getHeading)];
  const current = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const edits = new Map();
  for (const [i, id] of anchors.entries()) {
    if (current.has(id)) continue;
    const adjusted = i + (canonical === '/' || canonical === '/ru/' ? 2 : 0);
    const start = headings[adjusted]?.index === undefined ?
      page.indexOf('</footer>') : contentStart + headings[adjusted].index;
    if (start < 0) throw new Error('Cannot place an alias for ' + legacy + '#' + id);
    edits.set(start, (edits.get(start) ?? '') + '<span id="' + esc(id) + '" aria-hidden="true"></span>');
  }
  for (const [offset, markup] of [...edits].sort(([a],[b]) => b - a)) page = page.slice(0, offset) + markup + page.slice(offset);
  await writeFile(target, page);
  if (legacy === null || legacy === canonical) continue;
  const old = dest(legacy);
  await mkdir(dirname(old), { recursive: true });
  const absolute = site + canonical;
  const label = ru ? 'Открыть документацию' : 'Open documentation';
  await writeFile(old, `<!doctype html><html lang="${ru ? 'ru' : 'en'}"><meta charset="utf-8"><title>${label} | ReDeathmatch</title><link rel="canonical" href="${absolute}"><meta name="robots" content="noindex,follow"><script>location.replace(${JSON.stringify(canonical)}+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${canonical}"><p><a href="${canonical}">${label}</a></p></html>`);
}

const legacySitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  manifest.map(({ canonical }) => '<url><loc>' + site + canonical + '</loc></url>').join('') + '</urlset>\n';
await writeFile('dist/sitemap.xml', legacySitemap);
await writeFile('dist/sitemap.xml.gz', gzipSync(legacySitemap));

const content = await Promise.all(manifest.map(async ({ dest, ...entry }) => {
  const markdown = (await readFile(dest, 'utf8')).replace(/^---\n[\s\S]*?\n---\n+/, '');
  const file = join('dist', entry.canonical, 'index.md');
  await writeFile(file, '# ' + entry.title + '\n\n' + markdown);
  return { ...entry, markdown };
}));
const groups = [false, true].map((ru) =>
  (ru ? '## Русский' : '## English') + '\n\n' + content.filter(e => e.ru === ru)
    .map(e => '- [' + e.title + '](' + site + e.canonical + 'index.md): ' + e.description).join('\n'));
await writeFile('dist/llms.txt', '# ReDeathmatch\n\n> ReDeathmatch documentation for administrators of GoldSrc Counter-Strike servers. Start with Requirements or Installation, then use the command and configuration references.\n\n' + groups.join('\n\n') + '\n');
await writeFile('dist/llms-full.txt', '# ReDeathmatch documentation\n\n' + content.map(e =>
  '## ' + e.title + '\n\nSource: ' + site + e.canonical + '\n\n' + e.markdown).join('\n---\n\n'));
await mkdir('dist/search', { recursive: true });
await writeFile('dist/search/search_index.json', JSON.stringify({
  config: { lang: ['en', 'ru'], separator: '[\\s\\-]+' },
  docs: content.map(p => ({ location: p.canonical.slice(1), title: p.title, text: p.markdown })),
}));
