import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

export const site = 'https://redeathmatch.github.io';
export const product = 'https://github.com/ReDeathmatch/ReDeathmatch_AMXX';
const titles = {
  '/': ['ReDeathmatch', 'Deathmatch for Counter-Strike 1.6 and Condition Zero: respawns, equipment menus, spawn protection and configurable round modes.'],
  '/ru/': ['ReDeathmatch', 'Deathmatch для Counter-Strike 1.6 и Condition Zero: мгновенное возрождение, меню оружия, защита при спавне и режимы раундов.'],
  '/ru/blog/': ['Блог', 'Новости проекта и журнал релизов ReDeathmatch.'],
  '/blog/': ['Blog', 'Project news and release links for ReDeathmatch.'],
  '/getting-started/': ['Getting started', 'What ReDeathmatch is and how its AMX Mod X plugins use ReGameDLL_CS.'],
  '/getting-started/alternatives/': ['Alternatives', 'Compare ReDeathmatch with earlier Counter-Strike deathmatch projects.'],
  '/getting-started/requirements/': ['Requirements', 'Check the HLDS, ReGameDLL_CS, AMX Mod X and ReAPI requirements before installing ReDeathmatch.'],
  '/getting-started/installation/': ['Installation', 'Download ReDeathmatch, copy the files and enable its plugins.'],
  '/customizing/': ['Configuration', 'Configure equipment, server CVars, extra map configs and round modes.'],
  '/customizing/commands/': ['Commands', 'Look up player and administrator commands, including redm_reload and redm_edit_spawns.'],
  '/customizing/convars/': ['Console variables', 'Look up the console variables used by ReDeathmatch and ReGameDLL_CS.'],
  '/customizing/plugins/': ['Plugins', 'See the components that make up the ReDeathmatch plugin set.'],
  '/customizing/spawn-system/': ['Spawn system', 'Select spawn points and inspect the interactive spawn editor.'],
  '/customizing/spawn-system/systems-compare/': ['Spawn file formats', 'Compare the CSDM and ReDeathmatch spawn configuration formats.'],
  '/customizing/spawn-system/convertation/': ['Convert spawn files', 'Convert legacy CSDM spawn files to ReDeathmatch JSON.'],
  '/work-with-documentation/': ['Contribute to the docs', 'Build and preview the ReDeathmatch documentation with Astro Starlight.'],
  '/ru/getting-started/': ['Начало работы', 'Что такое ReDeathmatch и как плагины AMX Mod X используют ReGameDLL_CS.'],
  '/ru/getting-started/alternatives/': ['Альтернативы', 'Сравнение ReDeathmatch с более ранними реализациями Deathmatch для Counter-Strike.'],
  '/ru/getting-started/requirements/': ['Требования', 'Что нужно установить на сервере HLDS: ReGameDLL_CS, AMX Mod X и ReAPI.'],
  '/ru/getting-started/installation/': ['Установка', 'Как скачать ReDeathmatch, скопировать файлы и включить плагины.'],
  '/ru/customizing/': ['Конфигурация', 'Настройка оружия, переменных сервера, карт и режимов раундов.'],
  '/ru/customizing/commands/': ['Команды', 'Справочник команд игроков и администраторов, включая redm_reload и redm_edit_spawns.'],
  '/ru/customizing/convars/': ['Консольные переменные', 'Справочник консольных переменных ReDeathmatch и ReGameDLL_CS.'],
  '/ru/customizing/plugins/': ['Набор плагинов', 'Из каких плагинов состоит ReDeathmatch.'],
  '/ru/customizing/spawn-system/': ['Система возрождения', 'Как выбираются точки возрождения и как пользоваться редактором.'],
  '/ru/customizing/spawn-system/systems-compare/': ['Форматы точек возрождения', 'Сравнение форматов конфигурации точек CSDM и ReDeathmatch.'],
  '/ru/customizing/spawn-system/convertation/': ['Конвертация точек возрождения', 'Как преобразовать старые файлы CSDM в формат JSON ReDeathmatch.'],
  '/ru/work-with-documentation/': ['Работа с документацией', 'Как запустить и проверить документацию ReDeathmatch на Astro Starlight.'],
};
export function route(file, legacy = false) {
  if (file === 'blog/ru.md') return legacy ? null : '/ru/blog/';
  const clean = file.replace(/index\.md$/, '').replace(/\.md$/, '/');
  return '/' + (legacy ? clean : clean.replace(/^en\//, '').toLowerCase());
}
const tag = (text) => JSON.stringify(text);
const walk = async (path) => (await Promise.all((await readdir(path, { withFileTypes: true }))
  .map(entry => entry.isDirectory() ? walk(join(path, entry.name)) : join(path, entry.name)))).flat();
const heading = /^#{1,6}\s+.*$/m;
const contributing = (ru) => ru ?
  'Для сборки нужен Node.js 24. Исходные страницы находятся в `docs/`. Astro использует англоязычные страницы по умолчанию, русские опубликованы под `/ru/`.' :
  'Use Node.js 24. The source pages live in `docs/`. Astro serves English at the default routes and Russian under `/ru/`.';
const buildCommands = ['```sh','npm ci','npm run dev','npm run build','npm run preview','```'].join('\n');
const homeAction = (ru) => [
  'template: splash', 'hero:', '  tagline: ' + tag(titles[ru ? '/ru/' : '/'][1]), '  actions:',
  '    - text: ' + tag(ru ? 'Установить ReDeathmatch' : 'Install ReDeathmatch'),
  '      link: ' + (ru ? '/ru' : '') + '/getting-started/installation/',
  '      icon: right-arrow',
  '    - text: ' + tag(ru ? 'Релизы на GitHub' : 'Releases on GitHub'), '      link: ' + product + '/releases',
  '      variant: secondary',
  '    - text: ' + tag(ru ? 'English' : 'Русский'),
  '      link: ' + (ru ? '/' : '/ru/'),
  '      variant: minimal',
].join('\n');

export async function prepare() {
  const files = (await walk('docs')).filter(file => file.endsWith('.md'));
  await rm('src/content/docs', { force: true, recursive: true });
  const manifest = [];
  for (const file of files) {
    const original = relative('docs', file);
    const canonical = route(original);
    const legacy = route(original, true);
    const metadata = titles[canonical];
    if (!metadata) throw new Error('Missing title/description: ' + file);
    const ru = canonical.startsWith('/ru/');
    const home = canonical === '/' || canonical === '/ru/';
    let body = (await readFile(file, 'utf8')).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/\r\n/g, '\n').trim();
    if (home) {
      body = body.slice(body.search(heading));
      body = (ru ? '## О проекте\n\n' : '## Overview\n\n') +
        (ru ? 'ReDeathmatch добавляет режим Deathmatch в Counter-Strike 1.6 и Condition Zero. Начните с [системных требований](/ru/getting-started/requirements/) или [установки](/ru/getting-started/installation/).' :
          'ReDeathmatch adds Deathmatch to Counter-Strike 1.6 and Condition Zero. Start with the [server requirements](/getting-started/requirements/) or [installation steps](/getting-started/installation/).') +
        '\n\n' + body.replace(/^#\s*\n/, '').replace(/^<p[\s\S]*?(?=^#{1,6}\s)/m, '');
    }
    if (canonical.endsWith('/work-with-documentation/')) {
      body = contributing(ru) + '\n\n' + buildCommands + '\n\n' + (ru ?
        'После проверки измените исходники в репозитории документации. Сборка также проверяет старые URL, локальные ссылки и метаданные.' :
        'Edit the sources in the documentation repository. The build also checks legacy paths, local links, and metadata.');
    }
    if (canonical === '/blog/') body = 'There are no blog posts yet. Follow the [ReDeathmatch release notes](' + product + '/releases) for updates.';
    body = body
      .replace(/\[\[config file\|Configuration\]\]/g, '[configuration file](/customizing/)')
      .replace(/\.\.\/\.\.\/\.\.\/assets\//g, '/assets/')
      .replaceAll('https://github.com/wopox1337/ReDeathmatch/releases/latest', product + '/releases/latest')
      .replace(/^\?\?\?\+ note[^\n]*\n((?: {4}[^\n]*\n?)+)/gm, (_, note) =>
        ':::note\n' + note.replace(/^ {4}/gm, '').trimEnd() + '\n:::\n');
    if (/\?\?\?\+|\[\[config file/.test(body)) throw new Error('Unconverted legacy syntax: ' + file);
    const first = body.match(/^# ([^\n]+)\n/);
    if (first) body = body.slice(first[0].length).trimStart();
    const out = canonical === '/' ? 'index' : canonical.endsWith('/ru/') ? 'ru/index' : canonical.slice(1, -1);
    const dest = join('src/content/docs', out + '.md');
    await mkdir(dirname(dest), { recursive: true });
    const data = ['---', 'title: ' + tag(metadata[0]), 'description: ' + tag(metadata[1]), ...(home ? [homeAction(ru)] : []), '---'].join('\n');
    await writeFile(dest, data + '\n\n' + body + '\n');
    manifest.push({ canonical, legacy, ru, title: metadata[0], description: metadata[1], dest });
  }
  await cp('docs/assets', 'public/assets', { recursive: true });
  await mkdir('.astro', { recursive: true });
  await writeFile('.astro/redm-manifest.json', JSON.stringify(manifest.sort((a, b) => a.canonical.localeCompare(b.canonical))));
}
if (process.argv[1]?.endsWith('/prepare.mjs')) await prepare();
