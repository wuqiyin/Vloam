import { locales, type Locale } from '../../vloamclip/i18n/config';
import { localePath as clipLocalePath } from '../../vloamclip/i18n/ui';
import { mdSlugFromPath } from '../page-paths';
import type { LocalePathFn } from '../locale-paths';
import { localesForPage, type LocalizedPage } from './localized';
import type { ContentCategory, ContentPageData } from './types';

export type ProductPrefix = 'clip' | 'db';

export type ContentPathOpts = {
  pathFn?: LocalePathFn;
  productPrefix?: ProductPrefix;
  nativeOnly?: boolean;
};

/** Prefer the requested locale; zh stays zh, others keep their own code. */
export function contentLangFor(lang: Locale): Locale {
  return lang;
}

export function contentPagePath(
  lang: Locale,
  category: ContentCategory,
  slug: string,
  pathFn: LocalePathFn = clipLocalePath,
): string {
  return pathFn(lang, `${category}/${slug}/`);
}

const EN_ZH_CONTENT_SOURCE: Record<string, string> = {
  'articles/clipboard-beyond-system': 'src/vloamclip/content/seo-pages-extra.ts',
  'articles/clipboard-manager-mac': 'src/vloamclip/content/seo-pages-extra.ts',
  'articles/clipboard-manager-windows': 'src/vloamclip/content/seo-pages-discovery.ts',
  'alternatives/system-clipboard': 'src/vloamclip/content/seo-pages-extra.ts',
  'guides/clipboard-beyond-system': 'src/vloamclip/content/seo-pages-extra.ts',
  'guides/clipboard-manager-mac': 'src/vloamclip/content/seo-pages-extra.ts',
  'alternatives/paste': 'src/vloamclip/content/seo-pages-discovery.ts',
  'alternatives/ditto': 'src/vloamclip/content/seo-pages-discovery.ts',
  'guides/clipboard-manager-windows': 'src/vloamclip/content/seo-pages-discovery.ts',
  'alternatives/clipclip': 'src/vloamclip/content/seo-pages-competitors-clip.ts',
  'alternatives/copyq': 'src/vloamclip/content/seo-pages-competitors-clip.ts',
};

export function contentPageSourceFile(
  sitePagesRoot: string,
  lang: Locale,
  category: ContentCategory,
  slug?: string,
  productPrefix: ProductPrefix = 'clip',
): string {
  if (productPrefix === 'db') {
    if (lang === 'en') return `${sitePagesRoot}/db/${category}/[slug].astro`;
    return `${sitePagesRoot}/[lang]/db/${category}/[slug].astro`;
  }

  if (lang !== 'en' && lang !== 'zh') {
    return `src/vloamclip/content/i18n/${lang}-pages.ts`;
  }
  const key = slug ? `${category}/${slug}` : '';
  if (key && EN_ZH_CONTENT_SOURCE[key]) {
    return EN_ZH_CONTENT_SOURCE[key]!;
  }
  if (category === 'features') {
    return 'src/vloamclip/content/seo-pages-features.ts';
  }
  if (lang === 'en') return `${sitePagesRoot}/clip/${category}/[slug].astro`;
  return `${sitePagesRoot}/[lang]/clip/${category}/[slug].astro`;
}

export function contentPageEntries(
  sitePagesRoot: string,
  pages: Record<string, LocalizedPage>,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
  lastmodFallback?: string;
  category: ContentCategory;
  slug: string;
}> {
  const pathFn = opts.pathFn ?? clipLocalePath;
  const productPrefix = opts.productPrefix ?? 'clip';
  const nativeOnly = opts.nativeOnly ?? productPrefix === 'db';

  const entries: Array<{
    id: Locale;
    path: string;
    mdSlug: string;
    sourceFile: string;
    lastmodFallback?: string;
    category: ContentCategory;
    slug: string;
  }> = [];

  for (const [key, page] of Object.entries(pages)) {
    const [category, slug] = key.split('/') as [ContentCategory, string];
    const langs = nativeOnly ? localesForPage(page) : locales;
    for (const lang of langs) {
      if (!nativeOnly && lang !== 'en' && !page[lang]) continue;
      const localized = page[lang] ?? page.en;
      const pagePath = contentPagePath(lang, category, slug, pathFn);
      entries.push({
        id: lang,
        path: pagePath,
        mdSlug: mdSlugFromPath(pagePath),
        sourceFile: contentPageSourceFile(sitePagesRoot, lang, category, slug, productPrefix),
        lastmodFallback: localized.updatedDate ?? localized.publishedDate,
        category,
        slug,
      });
    }
  }

  return entries;
}

export function featuresIndexEntries(
  sitePagesRoot: string,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'features', opts);
}

export function alternativesIndexEntries(
  sitePagesRoot: string,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'alternatives', opts);
}

export function guidesIndexEntries(
  sitePagesRoot: string,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'guides', opts);
}

export function articlesIndexEntries(
  sitePagesRoot: string,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'articles', opts);
}

function categoryIndexEntries(
  sitePagesRoot: string,
  category: 'features' | 'alternatives' | 'guides' | 'articles',
  opts: ContentPathOpts = {},
) {
  const pathFn = opts.pathFn ?? clipLocalePath;
  const productPrefix = opts.productPrefix ?? 'clip';
  return locales.map((lang) => {
    const path = pathFn(lang, `${category}/`);
    return {
      id: lang,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        lang === 'en'
          ? `${sitePagesRoot}/${productPrefix}/${category}/index.astro`
          : `${sitePagesRoot}/[lang]/${productPrefix}/${category}/index.astro`,
    };
  });
}

export function changelogEntries(
  sitePagesRoot: string,
  opts: ContentPathOpts = {},
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  const pathFn = opts.pathFn ?? clipLocalePath;
  const productPrefix = opts.productPrefix ?? 'clip';
  return locales.map((lang) => {
    const path = pathFn(lang, 'changelog/');
    return {
      id: lang,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        lang === 'en'
          ? `${sitePagesRoot}/${productPrefix}/changelog.astro`
          : `${sitePagesRoot}/[lang]/${productPrefix}/changelog.astro`,
    };
  });
}

/** @deprecated kept for callers that only need the type */
export type { ContentPageData };
