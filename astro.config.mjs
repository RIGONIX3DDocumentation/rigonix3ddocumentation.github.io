// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sidebarTopics from 'starlight-sidebar-topics';
import { assets } from './src/assets.mjs';

// The address of the site is found by itself when GitHub builds it.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const ownSite = !repo || repo.toLowerCase() === `${owner}.github.io`.toLowerCase();

export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321',
  base: ownSite ? '/' : `/${repo}`,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Rigonix3D Docs',
      description: 'Documentation for the Unity assets of Rigonix3D.',
      logo: { src: './src/assets/logo.png', alt: 'Rigonix3D' },
      favicon: '/favicon.png',
      customCss: ['./src/styles/rigonix.css'],
      social: [
        { icon: 'external', label: 'Unity Asset Store', href: 'https://assetstore.unity.com/publishers/72485' },
        { icon: 'email', label: 'Email', href: 'mailto:rigonix3d@gmail.com' },
      ],
      // The "Edit page" link below every page.
      editLink: owner ? { baseUrl: `https://github.com/${owner}/${repo}/edit/main/` } : undefined,
      lastUpdated: Boolean(owner),
      plugins: [
        sidebarTopics(
          assets.map((a) => ({
            label: a.name,
            icon: /** @type {any} */ (a.icon),
            link: `/${a.folder}/`,
            items: a.groups
              ? [
                  ...a.pages.map((p) => (p === 'index' ? a.folder : `${a.folder}/${p}`)),
                  ...a.groups.map((g) => ({
                    label: g.name,
                    items: [{ autogenerate: { directory: `${a.folder}/${g.folder}` } }],
                  })),
                ]
              : [{ label: 'Guide', items: [{ autogenerate: { directory: a.folder } }] }],
          })),
          { exclude: ['/'] },
        ),
      ],
    }),
  ],
});
