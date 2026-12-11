import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

export const site = 'https://redeathmatch.github.io';
export const product = 'https://github.com/ReDeathmatch/ReDeathmatch_AMXX';
const titles = {
  "/guides/rotate-round-modes/": ["Rotate round modes in a fixed order", "Run a predictable pistols and all-weapons cycle and reset temporary mode overrides."],
  "/ru/guides/rotate-round-modes/": ["Настроить последовательную смену режимов", "Чередуйте пистолетный и обычный раунды и сбрасывайте временные настройки режима."],
  "/guides/configure-mode-voting/": ["Configure voting for the next round mode", "Test who can vote, how long the vote lasts and when changes take effect."],
  "/ru/guides/configure-mode-voting/": ["Настроить голосование за следующий режим", "Проверьте, кто может голосовать, сколько длится выбор и когда применяется результат."],
  "/guides/aim-map-barrier/": ["Test an anti-rush barrier on an aim map", "Pick a suitable map and verify that blocking movement is independent of displaying the beam."],
  "/ru/guides/aim-map-barrier/": ["Проверить барьер против раша на aim-карте", "Выберите подходящую карту и проверьте блокировку движения отдельно от отрисовки луча."],
  "/guides/configure-drop-key/": ["Keep G for dropping weapons", "Separate the drop-command shortcut from the weapon-drop permission and keep /guns available."],
  "/ru/guides/configure-drop-key/": ["Оставить G для выбрасывания оружия", "Разделите привязку меню к команде drop и разрешение выбрасывать оружие."],
  "/guides/configure-combat-feedback/": ["Tune hit and kill feedback", "Separate hit sounds and kill flashes from health restoration and ammo refills."],
  "/ru/guides/configure-combat-feedback/": ["Настроить обратную связь при попаданиях и убийствах", "Разделите звук попадания, вспышку, лечение и перезарядку после убийства."],
  "/guides/team-switch-cooldown/": ["Allow team switching with a cooldown", "Let players change sides during practice without allowing back-to-back successful switches."],
  "/ru/guides/team-switch-cooldown/": ["Разрешить смену команды с задержкой", "Разрешите игрокам менять сторону на тренировке, сохранив паузу после успешного перехода."],
  "/explanation/preset-spawn-filters/": ["Why the preset rejects a spawn point", "Understand team checks, occupied hulls and the separate roles of distance and line of sight."],
  "/ru/explanation/preset-spawn-filters/": ["Почему пресет пропускает точку возрождения", "Разберитесь, как пресет учитывает команду, занятое место, расстояние и видимость."],
  "/explanation/cvar-layering/": ["How round modes apply and restore CVars", "Understand why an omitted mode setting can remain in effect, and what disabling ReDeathmatch restores."],
  "/ru/explanation/cvar-layering/": ["Как режимы раундов применяют и возвращают CVar", "Поймите, почему пропущенная настройка может остаться активной и что возвращает отключение ReDeathmatch."],
  "/guides/limit-kill-feed/": ["Show only relevant kill notices", "Verify which players and spectators receive kill-feed entries on a busy server."],
  "/ru/guides/limit-kill-feed/": ["Показывать только относящиеся к игроку убийства", "Проверьте, кому из игроков и зрителей видны записи об убийствах на загруженном сервере."],
  "/tutorials/read-active-round-mode/": ["Read the active round mode in a Pawn add-on", "Build a read-only server command that distinguishes routing state, a base profile and a selected mode index."],
  "/ru/tutorials/read-active-round-mode/": ["Прочитайте текущий режим раунда из аддона Pawn", "Сделайте серверную команду чтения, которая различает включение ReDeathmatch, базовый профиль и номер режима."],
  '/reference/api/': ["Plugin API", "Public Pawn API provided by ReDeathmatch.amxx, including native signatures, forwards and source links."],
  '/ru/reference/api/': ["API плагина", "Публичный Pawn API ReDeathmatch.amxx: нативы, форварды и ссылки на исходники."],
  '/reference/natives/': ["ReDeathmatch natives", "Use public native calls for activation, borrowed configuration and spawn-style registration."],
  '/ru/reference/natives/': ["Нативы ReDeathmatch", "Публичные нативы управления режимом, чтения конфига и регистрации стратегий возрождения."],
  '/reference/forwards/': ["Lifecycle and configuration forwards", "Handle initialization, state changes and configuration naming without guessing callback timing."],
  '/ru/reference/forwards/': ["Форварды жизненного цикла и конфигурации", "Обрабатывайте инициализацию, смену состояния и выбор имён конфигов в нужный момент."],
  '/tutorials/check-spawn-editor/': ["Inspect a spawn preset without editing it", "Use the spawn editor to connect a known map preset to in-game spawn markers."],
  '/ru/tutorials/check-spawn-editor/': ["Посмотрите пресет точек без изменений", "Свяжите готовый файл карты с точками, которые показывает редактор в игре."],
  '/guides/ffa/': ["Configure free-for-all deathmatch", "Choose free-for-all rules and test damage across nominal teams."],
  '/ru/guides/ffa/': ["Профиль FFA", "Настройте игру каждый за себя и проверьте урон внутри номинальной команды."],
  '/guides/team-csdm/': ["Configure team CSDM", "Keep teams while enabling continuous respawn, and verify friendly-fire rules."],
  '/ru/guides/team-csdm/': ["Командный CSDM", "Сохраните команды и непрерывное возрождение, проверьте урон по своим."],
  '/guides/spawn-protection/': ["Configure spawn protection", "Set a short immunity window, choose when attacks cancel it, and verify damage separately from the glow."],
  '/ru/guides/spawn-protection/': ["Настроить защиту после возрождения", "Настройте длительность, снятие защиты при атаке и проверьте урон отдельно от свечения."],
  '/guides/bot-practice/': ["Set up bot practice", "Configure private practice on a compatible bot-enabled server."],
  '/ru/guides/bot-practice/': ["Тренировка с ботами", "Настройте закрытую тренировку на сервере с поддержкой ботов."],
  '/guides/custom-spawn-preset/': ["Create a custom spawn preset", "Choose between editing map spawn points and writing a ReDM spawn style. Build a repeatable CT-side bot drill with a Pawn addon."],
  '/ru/guides/custom-spawn-preset/': ["Свой пресет спавна", "Когда достаточно изменить точки на карте, а когда нужен свой стиль ReDM. Пример аддона Pawn для тренировки с ботами на базе CT."],
  '/tutorials/': ["Tutorials", "Learn ReDeathmatch step by step and check the result on a private server."],
  '/ru/tutorials/': ["Уроки", "Изучите ReDeathmatch пошагово и проверьте результат на закрытом сервере."],
  '/tutorials/first-session/': ["Run your first Deathmatch session", "Check plugin loading, mode status, equipment selection and respawn on a private Counter-Strike test server."],
  '/ru/tutorials/first-session/': ["Первый сеанс Deathmatch", "Проверьте загрузку плагинов, состояние режима, меню оружия и возрождение на закрытом сервере."],
  '/guides/': ["How-to guides", "Install the mod, change one map safely or convert older spawn lists."],
  '/ru/guides/': ["Практические руководства", "Установите мод, безопасно настройте одну карту или перенесите старые точки возрождения."],
  "/guides/equipment-troubleshooting/": ["Troubleshoot missing equipment", "Find skipped or duplicate /guns entries, check bot lists, and separate ReDeathmatch menu choices from spawn equipment."],
  "/ru/guides/equipment-troubleshooting/": ["Почему оружие не появляется", "Найдите пропущенные строки и дубли в /guns, проверьте списки ботов и выясните, кто выдаёт оружие при спавне."],
  '/guides/change-map-config/': ["Change one map’s settings safely", "Test a map-specific config, verify active settings and restore the old file if needed."],
  '/ru/guides/change-map-config/': ["Безопасно измените настройки одной карты", "Проверьте конфиг отдельной карты, действующие настройки и безопасный откат."],
  '/reference/': ["Reference", "Look up ReDeathmatch commands, console variables, file paths and plugin components."],
  '/ru/reference/': ["Справочник", "Команды ReDeathmatch, консольные переменные, расположение файлов и состав плагинов."],
  '/reference/config-files/': ["Configuration files and lookup order", "Find the exact map, map-prefix and default mode config paths plus the separate spawn data directories."],
  '/ru/reference/config-files/': ["Файлы конфигурации и порядок поиска", "Точные пути конфигов карты, префикса и режима, а также отдельные каталоги данных возрождения."],
  '/explanation/': ["Explanation", "Understand how ReDeathmatch works with the game’s normal placement and where the project fits among deathmatch mods."],
  '/ru/explanation/': ["Объяснения", "Как ReDeathmatch взаимодействует со штатной логикой игры и чем отличается от других модов Deathmatch."],
  '/explanation/spawn-ownership/': ["Who chooses a player’s spawn?", "Follow how custom placement takes over on success and otherwise falls back to the normal Game DLL path."],
  '/ru/explanation/spawn-ownership/': ["Кто выбирает точку появления игрока?", "Когда действует нестандартная стратегия возрождения и когда выбор возвращается Game DLL."],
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
  const diataxis = /^diataxis\/(en|ru)\/([a-z-]+(?:--[a-z-]+)?)\.md$/.exec(file);
  if (diataxis) return legacy ? null : (diataxis[1] === 'ru' ? '/ru/' : '/') + diataxis[2].replace('--', '/') + '/';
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
  'template: splash', 'hero:', '  tagline: ' + tag(titles[ru ? '/ru/' : '/'][1]),
  '  image:', '    html: ' + tag('<img src="/assets/favicon.png" alt="" width="224" height="224" decoding="async">'),
  '  actions:',
  '    - text: ' + tag(ru ? 'Первый урок' : 'First tutorial'),
  '      link: ' + (ru ? '/ru' : '') + '/tutorials/first-session/',
  '      icon: right-arrow',
  '    - text: ' + tag(ru ? 'Релизы' : 'Releases'), '      link: ' + product + '/releases',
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
    if (home) {
      const prefix = ru ? '/ru' : '';
      const chapters = ru ? [
        ['Уроки', 'учимся на первом рабочем примере'], ['Руководства', 'выполняем конкретную задачу'],
        ['Справочник', 'ищем команду или путь к файлу'], ['Объяснения', 'разбираемся, почему система работает так'],
      ] : [
        ['Tutorials', 'learn through a first working session'], ['How-to guides', 'complete a practical task'],
        ['Reference', 'look up commands and file paths'], ['Explanation', 'understand why the mod behaves as it does'],
      ];
      body = '## ' + (ru ? 'Разделы документации' : 'Find your way through the docs') + '\n\n'
        + '<ul class="redm-chapters">\n' + chapters.map(([title, detail], i) =>
          '<li><a href="' + prefix + '/' + ['tutorials', 'guides', 'reference', 'explanation'][i] + '/"><strong>' + title + '</strong><span>' + detail + '</span></a></li>'
        ).join('\n') + '\n</ul>'
        + '\n\n' + body;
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
