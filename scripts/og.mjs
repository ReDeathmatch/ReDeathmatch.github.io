import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import opentype from 'opentype.js';
import { site } from './prepare.mjs';

const width = 1200;
const height = 630;
const directory = '_og';
const manifest = JSON.parse(await readFile('.astro/redm-manifest.json', 'utf8'));
const indexPath = '.astro/redm-og.json';
const digest = value => createHash('sha256').update(value).digest('hex');
const colors = {
  overview: '#FFB469', tutorials: '#FFA980', guides: '#FFBA6A',
  reference: '#FF8697', explanation: '#FBA3BB', project: '#FAC897',
};
const labels = {
  overview: ['Project documentation', 'Документация проекта'],
  tutorials: ['Tutorial', 'Урок'],
  guides: ['How-to guide', 'Руководство'],
  reference: ['Reference', 'Справочник'],
  explanation: ['Explanation', 'Объяснение'],
  project: ['Project', 'Проект'],
};
function section(canonical) {
  const page = canonical.replace(/^\/ru(?=\/)/, '');
  if (page === '/') return 'overview';
  const root = page.split('/')[1];
  if (Object.hasOwn(colors, root)) return root;
  if (page === '/getting-started/installation/' || page.endsWith('/convertation/')) return 'guides';
  if (['/getting-started/', '/getting-started/alternatives/', '/customizing/spawn-system/'].includes(page)) return 'explanation';
  if (root === 'customizing' || page === '/getting-started/requirements/') return 'reference';
  return 'project';
}
const shade = '#19141D';
const textLight = '#FFF3EF';
const descriptionLight = '#DBCAD4';
const left = 64;
const textWidth = 814;

function charsFitting(text, font, size, limit, tail = '') {
  let out = '';
  for (const char of text) {
    if (font.getAdvanceWidth(out + char + tail, size) > limit) break;
    out += char;
  }
  return out;
}

function wrap(text, font, size, limit) {
  const pending = text.trim().split(/\s+/u);
  const lines = [];
  let line = '';
  while (pending.length) {
    const word = pending.shift();
    const candidate = line ? line + ' ' + word : word;
    if (font.getAdvanceWidth(candidate, size) <= limit) line = candidate;
    else if (line) {
      lines.push(line);
      line = '';
      pending.unshift(word);
    } else {
      const first = charsFitting(word, font, size, limit);
      assert.ok(first, 'A glyph is wider than its OG text column');
      lines.push(first);
      pending.unshift(word.slice(first.length));
    }
  }
  if (line) lines.push(line);
  return lines;
}
function fit(text, font, sizes, limit, maxLines) {
  let lines;
  let size;
  for (size of sizes) {
    lines = wrap(text, font, size, limit);
    if (lines.length <= maxLines) break;
  }
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    lines[maxLines - 1] = charsFitting(lines[maxLines - 1], font, size, limit, '…').trimEnd() + '…';
  }
  return { lines, size };
}
function draw(font, text, x, baseline, size, color) {
  for (const glyph of text) assert.ok(font.hasChar(glyph), 'Missing OG font glyph: ' + glyph);
  return `<path fill="${color}" d="${font.getPath(text, x, baseline, size).toPathData(2)}"/>`;
}
const binaryFont = async name => {
  const bytes = await readFile(new URL('./og-fonts/' + name + '.ttf', import.meta.url));
  return opentype.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
};
const verifyPng = (bytes, name) => {
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', name);
  assert.equal(bytes.readUInt32BE(16), width, name);
  assert.equal(bytes.readUInt32BE(20), height, name);
  assert.ok(bytes.length > 10_000 && bytes.length < 300_000, name + ' PNG size out of bounds');
};

if (process.argv.includes('--verify')) {
  const index = JSON.parse(await readFile(indexPath, 'utf8'));
  const published = await readdir(join('dist', directory));
  const images = new Set();
  for (const { canonical, legacy, ru } of manifest) {
    const meta = index[canonical];
    assert.ok(meta?.src && meta.alt, canonical);
    assert.ok(meta.src.startsWith('/' + directory + '/'));
    const page = await readFile(join('dist', canonical, 'index.html'), 'utf8');
    assert.equal((page.match(/property="og:image"/g) ?? []).length, 1, canonical);
    assert.ok(page.includes(`<meta property="og:image" content="${site}${meta.src}"`), canonical);
    assert.ok(page.includes(`<meta name="twitter:image" content="${site}${meta.src}"`), canonical);
    for (const tag of [
      'property="og:image:type" content="image/png"',
      `property="og:image:width" content="${width}"`,
      `property="og:image:height" content="${height}"`,
      'property="og:image:alt" content="',
      `property="og:locale" content="${ru ? 'ru' : 'en'}"`,
      'name="twitter:image:alt" content="',
      'name="twitter:card" content="summary_large_image"',
    ]) assert.ok(page.includes(tag), canonical + ': ' + tag);
    const bytes = await readFile(join('dist', meta.src));
    verifyPng(bytes, canonical);
    assert.equal(meta.src, '/' + directory + '/' + digest(bytes).slice(0, 24) + '.png', canonical);
    images.add(digest(bytes));
    if (legacy && legacy !== canonical) {
      const alias = await readFile(join('dist', legacy, 'index.html'), 'utf8');
      assert.ok(!alias.includes('og:image') && !alias.includes('twitter:image'), legacy);
    }
  }
  const notFound = await readFile('dist/404.html', 'utf8');
  assert.ok(!notFound.includes('property="og:image"') && !notFound.includes('name="twitter:image"'));
  assert.equal(Object.keys(index).length, manifest.length);
  assert.equal(images.size, manifest.length, 'Duplicate preview images');
  assert.equal(published.length, manifest.length, 'Stale or extra preview files');
  console.log(`Verified ${images.size} unique ${width}×${height} social images, metadata, and exclusions.`);
} else {
  const [book, bold, logo] = await Promise.all([
    binaryFont('DejaVuSans'), binaryFont('DejaVuSans-Bold'), readFile('docs/assets/favicon.png'),
  ]);
  const image = logo.toString('base64');
  const index = {};
  await rm(join('public', directory), { recursive: true, force: true });
  await mkdir(join('public', directory), { recursive: true });
  for (const { canonical, title, description, ru } of manifest) {
    assert.ok(title.trim() && description.trim(), canonical + ' requires preview copy');
    const group = section(canonical);
    const accent = colors[group];
    const label = labels[group][Number(ru)].toUpperCase();
    const heading = fit(title, bold, [72, 66, 60, 54, 48], textWidth, 3);
    const sub = fit(description, book, [28, 26, 24], textWidth, 3);
    const titleBaselines = heading.lines.map((_, n) => 244 + n * (heading.size * 1.07));
    const subtitleStart = Math.max(367, titleBaselines.at(-1) + 60);
    const top = draw(bold, 'ReDeathmatch', left + 36, 82, 26, textLight);
    const category = draw(bold, label, left + 15, 155, 18, accent);
    const language = draw(bold, ru ? 'RU' : 'EN', 1087, 81, 19, accent);
    const header = heading.lines.map((line, n) => draw(bold, line, left, titleBaselines[n], heading.size, textLight)).join('');
    const body = sub.lines.map((line, n) => draw(book, line, left, subtitleStart + n * 34, sub.size, descriptionLight)).join('');
    const footer = fit('redeathmatch.github.io' + (canonical === '/' ? '' : canonical), book, [17], 1000, 1).lines[0];
    const footerText = draw(book, footer, left + 16, 580, 17, '#CCB8C6');
    const pillWidth = Math.ceil(bold.getAdvanceWidth(label, 18)) + 30;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="background" x2="1" y2="1"><stop stop-color="${shade}"/><stop offset="1" stop-color="#2B1D29"/></linearGradient>
        <radialGradient id="flare"><stop stop-color="${accent}" stop-opacity=".24"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
        <linearGradient id="tile" x2="1" y2="1"><stop stop-color="#FFF8F4"/><stop offset="1" stop-color="#E9D1D1"/></linearGradient>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#996077" stroke-opacity=".27"/></pattern>
      </defs>
      <rect width="1200" height="630" fill="url(#background)"/>
      <circle cx="1067" cy="287" r="245" fill="url(#flare)"/>
      <path d="M838 0H1200V630H838L997 309Z" fill="url(#grid)" opacity=".55"/>
      <g fill="none" stroke="${accent}" stroke-opacity=".3">
        <circle cx="1029" cy="316" r="129"/>
        <circle cx="1029" cy="316" r="148" stroke-dasharray="3 9"/>
        <path d="M1029 153v28m0 270v28m-163-163h28m270 0h28" stroke-width="2"/>
      </g>
      <rect x="941" y="228" width="176" height="176" rx="38" fill="#100D13" opacity=".8"/>
      <rect x="941" y="221" width="176" height="176" rx="38" fill="url(#tile)" stroke="${accent}" stroke-width="2"/>
      <image x="953" y="234" width="152" height="152" xlink:href="data:image/png;base64,${image}"/>
      <path fill="${accent}" d="M0 0h1200v5H0zM64 65h20v5H64zm0 10h12v5H64z"/>
      <rect x="1071" y="53" width="60" height="42" rx="21" fill="#2C2029" stroke="${accent}" stroke-opacity=".48"/>
      <path stroke="#634552" d="M64 104H1136M64 552H1136"/>
      <rect x="64" y="130" width="${pillWidth}" height="38" rx="19" fill="#3A2833" stroke="${accent}" stroke-opacity=".28"/>
      <circle cx="67" cy="575" r="3" fill="${accent}"/>
      ${top}${category}${language}${header}${body}${footerText}
    </svg>`;
    // Glyphs are turned into measured paths; no system-font lookup or runtime network.
    const bytes = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
    verifyPng(bytes, canonical);
    const name = digest(bytes).slice(0, 24) + '.png';
    await writeFile(join('public', directory, name), bytes);
    const alt = ru ? `ReDeathmatch: ${title} — ${labels[group][1]}` : `ReDeathmatch: ${title} — ${labels[group][0]}`;
    index[canonical] = { src: '/' + directory + '/' + name, width, height, alt };
  }
  assert.equal(new Set(Object.values(index).map(card => card.src)).size, manifest.length);
  await writeFile(indexPath, JSON.stringify(index));
  console.log(`Generated ${manifest.length} ReDeathmatch social images.`);
}
