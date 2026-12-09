import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import oldAnchors from './legacy-anchors.json' with { type: 'json' };
import { site } from './prepare.mjs';

const manifest = JSON.parse(await readFile('.astro/redm-manifest.json', 'utf8'));
const output = (route) => join('dist', route, 'index.html');
const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
const missing = [];
for (const { canonical, legacy, ru } of manifest) {
  const page = await readFile(output(canonical), 'utf8');
  const old = await readFile(output(legacy ?? canonical), 'utf8');
  assert.match(page, ru ? /<html[^>]+lang="ru"/ : /<html[^>]+lang="en"/, canonical);
  assert.ok(page.includes('rel="canonical" href="' + site + canonical + '"'), canonical);
  assert.ok(sitemap.includes(site + canonical + '</loc>'), canonical);
  assert.match(page, /hreflang="(?:en|ru)"/);
  assert.match(page, /application\/ld\+json/);
  if (canonical === '/' || canonical === '/ru/') {
    const hero = /<div class="hero[^>]*>[\s\S]*?(?=<div class="sl-markdown-content)/.exec(page)?.[0];
    assert.ok(hero?.includes('href="' + (ru ? '/' : '/ru/') + '"'), 'Missing visible homepage language link: ' + canonical);
  }
  assert.match(page, /rel="(?:shortcut )?icon"[^>]+href="\/assets\/favicon-48.png"/);
  if (canonical === '/' || canonical === '/ru/') {
    assert.match(page, /<img[^>]+src="\/assets\/favicon.png"/);
    const prefix = ru ? '/ru' : '';
    for (const section of ['tutorials', 'guides', 'reference', 'explanation']) {
      assert.ok(page.includes('href="' + prefix + '/' + section + '/"'), canonical + section);
    }
  }
  if (canonical.endsWith('/customizing/spawn-system/')) {
    assert.match(page, /src="\/assets\/spawns-editor-menu.png"/);
    assert.match(page, /src="\/assets\/spawns-editor-views.png"/);
  }
  assert.match(page, /google-site-verification/);
  assert.match(page, /yandex-verification/);
  if (legacy && legacy !== canonical) {
    assert.match(old, /noindex,follow/);
    assert.ok(old.includes('href="' + site + canonical + '"'), legacy);
  }
  for (const id of oldAnchors[legacy] ?? []) assert.ok(page.includes('id="' + id + '"'), legacy + '#' + id);
  for (const href of [...page.matchAll(/\b(?:href|src)="(\/[^"]+)"/g)].map((m) => m[1])) {
    const path = href.split(/[?#]/)[0];
    if (!existsSync(join('dist', path)) && !existsSync(output(path))) missing.push(canonical + ' → ' + href);
  }
}
assert.deepEqual(missing, []);
assert.equal(manifest.filter(p => p.legacy).length, Object.keys(oldAnchors).length);
for (const file of ['llms.txt', 'llms-full.txt', 'sitemap.xml', 'sitemap.xml.gz', 'robots.txt', 'feed_rss_created.xml',
  'feed_rss_updated.xml', 'feed_json_created.json', 'feed_json_updated.json', 'assets/favicon.png', 'assets/favicon-48.png', 'search/search_index.json', 'pagefind/pagefind.js']) {
  assert.ok(existsSync(join('dist', file)), file);
}
console.log('Verified ' + manifest.length + ' canonical pages, legacy paths and anchors, local assets, search, analytics markers and machine-readable documents.');
