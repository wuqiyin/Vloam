import type { ContentPageData } from './types';
import type { Locale } from '../../vloamclip/i18n/config';
import { localePath as clipLocalePath } from '../../vloamclip/i18n/ui';
import type { LocalePathFn } from '../locale-paths';
import {
  hasNativeLocale,
  localesForPage,
  pickLocalized,
  type LocalizedPage,
} from './localized';

export function categorySlugs(
  pages: Record<string, LocalizedPage>,
  category: string,
): string[] {
  return Object.keys(pages)
    .filter((key) => key.startsWith(`${category}/`))
    .map((key) => key.split('/')[1]!);
}

export function resolveContentPage(
  pages: Record<string, LocalizedPage>,
  category: string,
  slug: string | undefined,
  lang: Locale,
): ContentPageData | undefined {
  if (!slug) return undefined;
  const page = pages[`${category}/${slug}`];
  if (!page) return undefined;
  return pickLocalized(page, lang);
}

/** True when the locale has native copy (not EN fallback). */
export function contentHasNativeLocale(
  pages: Record<string, LocalizedPage>,
  category: string,
  slug: string,
  lang: Locale,
): boolean {
  const page = pages[`${category}/${slug}`];
  if (!page) return lang === 'en';
  return hasNativeLocale(page, lang);
}

/**
 * hreflang cluster for a content page — only locales with native copy.
 * Missing translations are omitted (not pointed at EN fallback).
 */
export function contentAlternatePaths(
  pages: Record<string, LocalizedPage>,
  category: string,
  slug: string,
  pathFn: LocalePathFn = clipLocalePath,
): Partial<Record<Locale, string>> {
  const page = pages[`${category}/${slug}`];
  const out: Partial<Record<Locale, string>> = {};
  const langs = page ? localesForPage(page) : (['en'] as Locale[]);
  for (const loc of langs) {
    out[loc] = pathFn(loc, `${category}/${slug}/`);
  }
  return out;
}

/** getStaticPaths helper — emit every prefixed locale; missing copy falls back to EN. */
export function localizedSlugPaths(
  pages: Record<string, LocalizedPage>,
  category: string,
  prefixedLocales: readonly Locale[],
): Array<{ params: { lang: string; slug: string } }> {
  return prefixedLocales.flatMap((lang) =>
    categorySlugs(pages, category).map((slug) => ({ params: { lang, slug } })),
  );
}
