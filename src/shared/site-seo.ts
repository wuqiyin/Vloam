import type { Locale } from '../vloamclip/i18n/config';
import { locales, defaultLocale } from '../vloamclip/i18n/config';
import { localePath as clipLocalePath } from '../vloamclip/i18n/ui';
import { localePath as dbLocalePath } from '../vloamdb/i18n/ui';
import { CLIP_SEO_PAGES } from '../vloamclip/content/seo-pages';
import { DB_SEO_PAGES } from '../vloamdb/content/seo-pages';
import {
  changelogEntries,
  contentPageEntries,
  featuresIndexEntries,
  alternativesIndexEntries,
  guidesIndexEntries,
  articlesIndexEntries,
  type ContentPathOpts,
} from './content/paths';
import { mdSlugFromPath, ogImagePathFromPagePath } from './page-paths';
import type { LocalePathFn } from './locale-paths';

/**
 * SEO constants for landing products.
 * IndexNow keys are verification tokens (published at /<key>.txt), not secrets.
 */
export type LandingLocale = Locale;

export type TrustSlug = 'privacy' | 'terms' | 'about' | 'contact';

export type SiteSeoConfig = {
  siteName: string;
  siteUrl: string;
  host: string;
  /** IndexNow key verification token (8–128 chars `[A-Za-z0-9-]`). */
  indexNowKey: string;
  operatingSystem: string;
  applicationCategory: string;
  srcPagesRoot: string;
  publicIconPath: string;
  product: 'clip' | 'db';
  /** Organization.logo absolute path segment (under site root). */
  logoPath?: string;
  knowsAbout?: readonly string[];
  offer?: {
    price: string;
    priceCurrency: string;
    description: string;
  };
};

export const clipSeo: SiteSeoConfig = {
  siteName: 'VloamClip',
  siteUrl: 'https://vloam.com',
  host: 'vloam.com',
  indexNowKey: 'vloamclip8f3a2c1b9e4d6075',
  operatingSystem: 'macOS, Windows',
  applicationCategory: 'UtilitiesApplication',
  srcPagesRoot: 'src/pages',
  publicIconPath: 'public/appicon.png',
  product: 'clip',
};

export const dbSeo: SiteSeoConfig = {
  siteName: 'VloamDb',
  siteUrl: 'https://vloam.com',
  host: 'vloam.com',
  indexNowKey: 'vloamdb7c2e9a1f4b8d3056',
  operatingSystem: 'macOS, Windows',
  applicationCategory: 'DeveloperApplication',
  srcPagesRoot: 'src/pages',
  publicIconPath: 'public/vloamdb/appicon.png',
  product: 'db',
  logoPath: '/logo.png',
  knowsAbout: [
    'VloamDb',
    'MySQL client',
    'DeveloperApplication',
    'macOS',
    'Windows',
    'SQL console',
    'database GUI',
  ],
  offer: {
    price: '4.99',
    priceCurrency: 'USD',
    description: '15-day full trial after sign-in; then one-time unlock',
  },
};

export type LandingPageEntry = {
  id: LandingLocale;
  path: string;
  /** Path param for /zh.md style routes */
  mdSlug: string;
  sourceFile: string;
  /** Explicit content date (YYYY-MM-DD) used when git checkout is shallow. */
  lastmodFallback?: string;
};

function pathFnFor(config: SiteSeoConfig): LocalePathFn {
  return config.product === 'db' ? dbLocalePath : clipLocalePath;
}

function pathOptsFor(config: SiteSeoConfig): ContentPathOpts {
  return {
    pathFn: pathFnFor(config),
    productPrefix: config.product,
    nativeOnly: config.product === 'db',
  };
}

export function homePages(config: SiteSeoConfig): LandingPageEntry[] {
  const pathFn = pathFnFor(config);
  const product = config.product;
  return locales.map((id) => {
    const path = pathFn(id);
    return {
      id,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        id === defaultLocale || id === 'zh'
          ? product === 'db'
            ? 'src/vloamdb/i18n/ui.ts'
            : 'src/vloamclip/i18n/ui.ts'
          : product === 'db'
            ? 'src/vloamdb/i18n/shell-overrides.ts'
            : 'src/vloamclip/i18n/shell-overrides.ts',
    };
  });
}

export function trustPages(_config: SiteSeoConfig): LandingPageEntry[] {
  // Studio hosts about/privacy/terms; product landings don't emit trust routes.
  return [];
}

function seoPagesFor(config: SiteSeoConfig) {
  if (config.product === 'db') return DB_SEO_PAGES;
  const filtered: Record<string, (typeof CLIP_SEO_PAGES)[string]> = {};
  for (const [key, value] of Object.entries(CLIP_SEO_PAGES)) {
    if (key.startsWith('articles/')) {
      filtered[key] = value;
    }
  }
  return filtered;
}

export function contentPages(config: SiteSeoConfig): LandingPageEntry[] {
  return contentPageEntries(config.srcPagesRoot, seoPagesFor(config), pathOptsFor(config)).map(
    (entry) => ({
      id: entry.id,
      path: entry.path,
      mdSlug: entry.mdSlug,
      sourceFile: entry.sourceFile,
      lastmodFallback: entry.lastmodFallback,
    }),
  );
}

export function clipArticlesIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return articlesIndexEntries(config.srcPagesRoot, pathOptsFor(config)).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
  }));
}

export function changelogPages(config: SiteSeoConfig): LandingPageEntry[] {
  return changelogEntries(config.srcPagesRoot, pathOptsFor(config)).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile:
      config.product === 'db' ? 'public/vloamdb/changelog.json' : 'public/vloamclip/changelog.json',
  }));
}

export function featuresIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return featuresIndexEntries(config.srcPagesRoot, pathOptsFor(config)).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
  }));
}

function indexPagesFrom(
  entries: (
    root: string,
    opts?: ContentPathOpts,
  ) => Array<{ id: LandingLocale; path: string; mdSlug: string; sourceFile: string }>,
  config: SiteSeoConfig,
): LandingPageEntry[] {
  return entries(config.srcPagesRoot, pathOptsFor(config)).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
  }));
}

export function alternativesIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return indexPagesFrom(alternativesIndexEntries, config);
}

export function guidesIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return indexPagesFrom(guidesIndexEntries, config);
}

/** Keyword hub pages: EN `/clip/clipboard-manager/`, locales `/{lang}/clip/clipboard-manager/`. */
export function zhHubPages(config: SiteSeoConfig): LandingPageEntry[] {
  if (config.product !== 'clip') return [];
  return locales.map((id) => {
    const path = clipLocalePath(id, 'clipboard-manager/');
    return {
      id,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        id === defaultLocale
          ? `${config.srcPagesRoot}/clip/clipboard-manager.astro`
          : `${config.srcPagesRoot}/[lang]/clip/clipboard-manager.astro`,
    };
  });
}

/** Keyword hub pages: EN `/db/mysql-client/`, locales `/{lang}/db/mysql-client/`. */
export function mysqlHubPages(config: SiteSeoConfig): LandingPageEntry[] {
  if (config.product !== 'db') return [];
  return locales.map((id) => {
    const path = dbLocalePath(id, 'mysql-client/');
    return {
      id,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        id === defaultLocale
          ? `${config.srcPagesRoot}/db/mysql-client.astro`
          : `${config.srcPagesRoot}/[lang]/db/mysql-client.astro`,
    };
  });
}

/** Clip landing page set (default for `landingPages`). */
export function clipLandingPages(config: SiteSeoConfig = clipSeo): LandingPageEntry[] {
  return [
    ...homePages(config),
    ...clipArticlesIndexPages(config),
    ...contentPages(config),
    ...changelogPages(config),
  ];
}

/** Db landing page set under `/db/`. */
export function dbLandingPages(config: SiteSeoConfig = dbSeo): LandingPageEntry[] {
  return [
    ...homePages(config),
    ...featuresIndexPages(config),
    ...alternativesIndexPages(config),
    ...clipArticlesIndexPages(config),
    ...mysqlHubPages(config),
    ...contentPages(config),
    ...changelogPages(config),
  ];
}

export function landingPages(config: SiteSeoConfig): LandingPageEntry[] {
  return config.product === 'db' ? dbLandingPages(config) : clipLandingPages(config);
}

export function pageUrl(config: SiteSeoConfig, path: string) {
  return new URL(path, config.siteUrl).href;
}

export function ogImageUrl(config: SiteSeoConfig, pagePath = '/') {
  return new URL(ogImagePathFromPagePath(pagePath), config.siteUrl).href;
}

export { mdSlugFromPath, ogImagePathFromPagePath } from './page-paths';
