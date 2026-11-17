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
    prefetchAll: false,
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'pl', 'ro', 'zh'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    '/clip': 'https://clip.vloam.com/',
    '/db': 'https://db.vloam.com/',
    '/zh/clip': 'https://clip.vloam.com/zh/',
    '/zh/db': 'https://db.vloam.com/zh/',
    '/products': '/',
    '/articles': 'https://clip.vloam.com/guides/',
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
