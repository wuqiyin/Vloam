import type { ContentPageData } from './types';
import type { Locale } from '../../vloamclip/i18n/config';
import { pickLocalized, type LocalizedPage } from './localized';
import { shellAlternatePaths } from '../locale-paths';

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

export function contentAlternatePaths(category: string, slug: string) {
  return shellAlternatePaths(`${category}/${slug}/`);
}

/** getStaticPaths helper — only locales with authored copy (not EN fallback). */
export function localizedSlugPaths(
  pages: Record<string, LocalizedPage>,
  category: string,
  prefixedLocales: readonly Locale[],
): Array<{ params: { lang: string; slug: string } }> {
  return prefixedLocales.flatMap((lang) =>
    categorySlugs(pages, category)
      .filter((slug) => Boolean(pages[`${category}/${slug}`]?.[lang]))
      .map((slug) => ({ params: { lang, slug } })),
  );
}
