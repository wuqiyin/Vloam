// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Locale code → pure language code (match DbLanding / hreflang) */
const sitemapLocales = {
  en: 'en',
  es: 'es',
  fr: 'fr',
  de: 'de',
  pt: 'pt',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  ro: 'ro',
  zh: 'zh',
};

const LEGAL_SITEMAP_EXCLUDE = [
  '/privacy/',
  '/terms/',
  '/zh/privacy/',
  '/zh/terms/',
  '/es/privacy/',
  '/es/terms/',
  '/fr/privacy/',
  '/fr/terms/',
  '/de/privacy/',
  '/de/terms/',
  '/pt/privacy/',
  '/pt/terms/',
  '/it/privacy/',
  '/it/terms/',
  '/nl/privacy/',
  '/nl/terms/',
  '/pl/privacy/',
  '/pl/terms/',
  '/ro/privacy/',
  '/ro/terms/',
];

export default defineConfig({
  site: 'https://vloam.com',
  outDir: './dist',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'pl', 'ro', 'zh'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    '/db/guides': '/db/articles/',
    '/db/guides/mysql-client-mac': '/db/articles/mysql-client-mac/',
    '/db/guides/mysql-client-windows': '/db/articles/mysql-client-windows/',
    '/db/guides/mysql-client-recommendations': '/db/articles/mysql-client-recommendations/',
    '/db/mysql-client-mac': '/db/articles/mysql-client-mac/',
    '/db/mysql-client-windows': '/db/articles/mysql-client-windows/',
    '/db/datagrip-alternative': '/db/alternatives/datagrip/',
    '/db/tableplus-alternative': '/db/alternatives/tableplus/',
    '/db/navicat-alternative': '/db/alternatives/navicat/',
    '/db/mysql-workbench-alternative': '/db/alternatives/mysql-workbench/',
    '/db/security': '/db/features/production-readonly/',
    '/db/keyboard-shortcuts': '/db/features/themes-and-shortcuts/',
    '/db/compare': '/db/alternatives/',
    '/db/compare/vloamdb-vs-datagrip': '/db/alternatives/datagrip/',
    '/db/compare/vloamdb-vs-tableplus': '/db/alternatives/tableplus/',
    '/db/compare/vloamdb-vs-navicat': '/db/alternatives/navicat/',
    '/db/compare/vloamdb-vs-mysql-workbench': '/db/alternatives/mysql-workbench/',
    '/clip/guides': '/clip/articles/',
    '/clip/guides/clipboard-beyond-system': '/clip/articles/clipboard-beyond-system/',
    '/clip/guides/clipboard-manager-mac': '/clip/articles/clipboard-manager-mac/',
    '/clip/guides/clipboard-manager-windows': '/clip/articles/clipboard-manager-windows/',
    '/products': '/',
    '/products/': '/',
    '/articles': '/clip/articles/',
    '/articles/': '/clip/articles/',
    '/zh/db/guides': '/zh/db/articles/',
    '/zh/db/guides/mysql-client-mac': '/zh/db/articles/mysql-client-mac/',
    '/zh/db/guides/mysql-client-windows': '/zh/db/articles/mysql-client-windows/',
    '/zh/db/guides/mysql-client-recommendations': '/zh/db/articles/mysql-client-recommendations/',
    '/zh/clip/guides': '/zh/clip/articles/',
    '/zh/clip/guides/clipboard-beyond-system': '/zh/clip/articles/clipboard-beyond-system/',
    '/zh/clip/guides/clipboard-manager-mac': '/zh/clip/articles/clipboard-manager-mac/',
    '/zh/clip/guides/clipboard-manager-windows': '/zh/clip/articles/clipboard-manager-windows/',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: sitemapLocales,
      },
      filter: (page) => {
        if (
          [
            '/og.jpg',
            '/og/',
            '/404',
            '.md',
            '/schema/',
            '/schemamap',
            '/feed.xml',
            '/.well-known/',
            '.txt',
          ].some((pat) => page.includes(pat))
        ) {
          return false;
        }
        try {
          const path = new URL(page).pathname;
          if (LEGAL_SITEMAP_EXCLUDE.some((p) => path === p || path.endsWith(p))) return false;
          if (/\/(privacy|terms)\/?$/.test(path)) return false;
        } catch {
          /* keep */
        }
        return true;
      },
    }),
  ],
});
