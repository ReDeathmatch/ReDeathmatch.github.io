import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const group = (en, ru, items) => ({ label: en, translations: { ru }, items });
export default defineConfig({
  site: 'https://redeathmatch.github.io',
  trailingSlash: 'always',
  integrations: [starlight({
    title: 'ReDeathmatch',
    defaultLocale: 'root',
    locales: { root: { label: 'English', lang: 'en' }, ru: { label: 'Русский', lang: 'ru' } },
    logo: { src: './docs/assets/favicon.png' },
    favicon: '/assets/favicon-48.png',
    customCss: ['./src/styles/redm.css'],
    components: { Head: './src/components/Head.astro', Footer: './src/components/Footer.astro' },
    social: [{ icon: 'github', label: 'ReDeathmatch_AMXX on GitHub', href: 'https://github.com/ReDeathmatch/ReDeathmatch_AMXX' }],
    sidebar: [
      group('Tutorials', 'Уроки', ['tutorials', 'tutorials/read-active-round-mode',  'tutorials/first-session', 'tutorials/check-spawn-editor']),
      group('How-to guides', 'Руководства', ['guides', 'guides/rotate-round-modes', 'guides/configure-mode-voting', 'guides/aim-map-barrier', 'guides/configure-drop-key', 'guides/configure-combat-feedback', 'guides/team-switch-cooldown', 'guides/limit-kill-feed',  'getting-started/installation', 'guides/change-map-config', 'guides/equipment-troubleshooting', 'guides/ffa', 'guides/team-csdm', 'guides/bot-practice', 'guides/spawn-protection', 'guides/custom-spawn-preset', 'customizing/spawn-system/convertation']),
      group('Reference', 'Справочник', ['reference', 'getting-started/requirements', 'reference/config-files', 'reference/api', 'reference/natives', 'reference/forwards', 'customizing', 'customizing/commands', 'customizing/convars', 'customizing/plugins', 'customizing/spawn-system/systems-compare']),
      group('Explanation', 'Объяснения', ['explanation', 'explanation/preset-spawn-filters', 'explanation/cvar-layering',  'explanation/spawn-ownership', 'getting-started', 'customizing/spawn-system', 'getting-started/alternatives']),
      group('Project', 'Проект', ['work-with-documentation'])
    ],
    head: [
      { tag: 'meta', attrs: { name: 'google-site-verification', content: 'eSXRe4m7ESYT7LLhgkAbZYwvcwoaMd1qc8rhL0d0aNA' } },
      { tag: 'meta', attrs: { name: 'yandex-verification', content: 'a3fa4b3aaa9fb637' } },
      { tag: 'script', attrs: { src: '/analytics.js', defer: true } }
    ],
  })],
});
