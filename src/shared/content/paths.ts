import { locales, type Locale } from '../../vloamclip/i18n/config';
import { localePath } from '../../vloamclip/i18n/ui';
import { mdSlugFromPath } from '../page-paths';
import type { LocalizedPage } from './localized';
import type { ContentCategory, ContentPageData } from './types';

/** Prefer the requested locale; zh stays zh, others keep their own code. */
export function contentLangFor(lang: Locale): Locale {
  return lang;
}

export function contentPagePath(lang: Locale, category: ContentCategory, slug: string): string {
  return localePath(lang, `${category}/${slug}/`);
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
): string {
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
): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
  lastmodFallback?: string;
  category: ContentCategory;
  slug: string;
}> {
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
    for (const lang of locales) {
      if (lang !== 'en' && !page[lang]) continue;
      const localized = page[lang] ?? page.en;
      entries.push({
        id: lang,
        path: contentPagePath(lang, category, slug),
        mdSlug: mdSlugFromPath(contentPagePath(lang, category, slug)),
        sourceFile: contentPageSourceFile(sitePagesRoot, lang, category, slug),
        lastmodFallback: localized.updatedDate ?? localized.publishedDate,
        category,
        slug,
      });
    }
  }

  return entries;
}

export function featuresIndexEntries(sitePagesRoot: string): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'features');
}

export function alternativesIndexEntries(sitePagesRoot: string): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'alternatives');
}

export function guidesIndexEntries(sitePagesRoot: string): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'guides');
}

export function articlesIndexEntries(sitePagesRoot: string): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return categoryIndexEntries(sitePagesRoot, 'articles');
}

function categoryIndexEntries(
  sitePagesRoot: string,
  category: 'features' | 'alternatives' | 'guides' | 'articles',
) {
  return locales.map((lang) => {
    const path = localePath(lang, `${category}/`);
    return {
      id: lang,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        lang === 'en'
          ? `${sitePagesRoot}/clip/${category}/index.astro`
          : `${sitePagesRoot}/[lang]/clip/${category}/index.astro`,
    };
  });
}

export function changelogEntries(sitePagesRoot: string): Array<{
  id: Locale;
  path: string;
  mdSlug: string;
  sourceFile: string;
}> {
  return locales.map((lang) => {
    const path = localePath(lang, 'changelog/');
    return {
      id: lang,
      path,
      mdSlug: mdSlugFromPath(path),
      sourceFile:
        lang === 'en' ? `${sitePagesRoot}/clip/changelog.astro` : `${sitePagesRoot}/[lang]/clip/changelog.astro`,
    };
  });
}

/** @deprecated kept for callers that only need the type */
export type { ContentPageData };
