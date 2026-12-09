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
    favicon: '/assets/favicon.png',
    customCss: ['./src/styles/redm.css'],
    components: { Head: './src/components/Head.astro', Footer: './src/components/Footer.astro' },
    social: [{ icon: 'github', label: 'ReDeathmatch_AMXX on GitHub', href: 'https://github.com/ReDeathmatch/ReDeathmatch_AMXX' }],
    sidebar: [
      group('Get started', 'Начало работы', ['getting-started', 'getting-started/requirements', 'getting-started/installation', 'getting-started/alternatives']),
      group('Configure', 'Настройка', ['customizing', 'customizing/commands', 'customizing/convars', 'customizing/plugins',
        group('Spawns', 'Точки возрождения', ['customizing/spawn-system', 'customizing/spawn-system/systems-compare', 'customizing/spawn-system/convertation'])]),
      group('Project', 'Проект', ['work-with-documentation'])
    ],
    head: [
      { tag: 'meta', attrs: { name: 'google-site-verification', content: 'eSXRe4m7ESYT7LLhgkAbZYwvcwoaMd1qc8rhL0d0aNA' } },
      { tag: 'meta', attrs: { name: 'yandex-verification', content: 'a3fa4b3aaa9fb637' } },
      { tag: 'script', attrs: { src: '/analytics.js', defer: true } }
    ],
  })],
});
