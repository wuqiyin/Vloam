import type { Locale } from '../vloamclip/i18n/config';
import { locales, defaultLocale } from '../vloamclip/i18n/config';
import { localePath } from '../vloamclip/i18n/ui';
import { CLIP_SEO_PAGES } from '../vloamclip/content/seo-pages';
import {
  changelogEntries,
  contentPageEntries,
  featuresIndexEntries,
  alternativesIndexEntries,
  guidesIndexEntries,
  articlesIndexEntries,
} from './content/paths';
import { mdSlugFromPath, ogImagePathFromPagePath } from './page-paths';

/**
 * SEO constants for the VloamClip landing site.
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

export function homePages(_config: SiteSeoConfig): LandingPageEntry[] {
  return locales.map((id) => {
    const path = localePath(id);
    return {
      id,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        id === defaultLocale || id === 'zh'
          ? 'src/vloamclip/i18n/ui.ts'
          : 'src/vloamclip/i18n/shell-overrides.ts',
    };
  });
}

export function trustPages(_config: SiteSeoConfig): LandingPageEntry[] {
  const slugs: TrustSlug[] = ['privacy', 'terms', 'about', 'contact'];
  return slugs.flatMap((slug) =>
    locales.map((id) => {
      const path = localePath(id, `${slug}/`);
      const isEnOrZh = id === defaultLocale || id === 'zh';
      const euSource =
        slug === 'privacy'
          ? 'src/shared/trust-i18n/privacy-section-defs.ts'
          : slug === 'terms'
            ? 'src/shared/trust-i18n/terms-section-defs.ts'
            : 'src/shared/trust-i18n/eu-trust.ts';
      return {
        id,
        path,
        mdSlug: mdSlugFromPath(path),
        sourceFile: isEnOrZh ? 'src/shared/trust-content.ts' : euSource,
      };
    }),
  );
}

function seoPagesFor(_config: SiteSeoConfig) {
  const filtered: Record<string, (typeof CLIP_SEO_PAGES)[string]> = {};
  for (const [key, value] of Object.entries(CLIP_SEO_PAGES)) {
    if (key.startsWith('articles/')) {
      filtered[key] = value;
    }
  }
  return filtered;
}

export function contentPages(config: SiteSeoConfig): LandingPageEntry[] {
  return contentPageEntries(config.srcPagesRoot, seoPagesFor(config)).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
    lastmodFallback: entry.lastmodFallback,
  }));
}

export function clipArticlesIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return articlesIndexEntries(config.srcPagesRoot).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
  }));
}

export function changelogPages(config: SiteSeoConfig): LandingPageEntry[] {
  return changelogEntries(config.srcPagesRoot).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: 'public/changelog.json',
  }));
}

export function featuresIndexPages(config: SiteSeoConfig): LandingPageEntry[] {
  return featuresIndexEntries(config.srcPagesRoot).map((entry) => ({
    id: entry.id,
    path: entry.path,
    mdSlug: entry.mdSlug,
    sourceFile: entry.sourceFile,
  }));
}

export function landingPages(config: SiteSeoConfig): LandingPageEntry[] {
  return [
    ...homePages(config),
    ...clipArticlesIndexPages(config),
    ...contentPages(config),
    ...changelogPages(config),
  ];
}

/** Keyword hub pages: EN `/clip/clipboard-manager/`, locales `/{lang}/clip/clipboard-manager/`. */
export function zhHubPages(config: SiteSeoConfig): LandingPageEntry[] {
  return locales.map((id) => {
    const path = localePath(id, 'clipboard-manager/');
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

function indexPagesFrom(
  entries: (root: string) => Array<{ id: LandingLocale; path: string; mdSlug: string; sourceFile: string }>,
  config: SiteSeoConfig,
): LandingPageEntry[] {
  return entries(config.srcPagesRoot).map((entry) => ({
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

export function pageUrl(config: SiteSeoConfig, path: string) {
  return new URL(path, config.siteUrl).href;
}

export function ogImageUrl(config: SiteSeoConfig, pagePath = '/') {
  return new URL(ogImagePathFromPagePath(pagePath), config.siteUrl).href;
}

export { mdSlugFromPath, ogImagePathFromPagePath } from './page-paths';
