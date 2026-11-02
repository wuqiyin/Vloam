// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** Locale code → BCP-47 tag */
const sitemapLocales = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  pt: 'pt-PT',
  it: 'it-IT',
  nl: 'nl-NL',
  pl: 'pl-PL',
  ro: 'ro-RO',
  zh: 'zh-CN',
};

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
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: sitemapLocales,
      },
      filter: (page) =>
        ![
          '/og.jpg',
          '/og/',
          '/404',
          '.md',
          '/schema/',
          '/schemamap',
          '/feed.xml',
          '/.well-known/',
          '.txt',
        ].some((pat) => page.includes(pat)),
    }),
  ],
});
