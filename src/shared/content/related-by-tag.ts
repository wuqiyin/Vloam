import type { Locale } from '../../vloamclip/i18n/config';
import { localePath as clipLocalePath } from '../../vloamclip/i18n/ui';
import type { LocalePathFn } from '../locale-paths';
import type { LocalizedPage } from './localized';
import type { ContentPageData, ContentRelatedLink } from './types';

/** Build same-tag related links from the SEO page catalog (excludes self). */
export function relatedByTag(
  catalog: Record<string, LocalizedPage>,
  page: ContentPageData,
  lang: Locale,
  limit = 4,
  pathFn: LocalePathFn = clipLocalePath,
): ContentRelatedLink[] {
  const tags = new Set((page.tags ?? []).map((t) => t.toLowerCase()));
  if (tags.size === 0) return [];

  const scored: Array<{ score: number; href: string; label: string }> = [];
  for (const [key, localized] of Object.entries(catalog)) {
    const other = localized[lang] ?? localized.en;
    if (!other || other.slug === page.slug) continue;
    const otherTags = other.tags ?? [];
    const overlap = otherTags.filter((t) => tags.has(t.toLowerCase())).length;
    if (overlap === 0) continue;
    const [category, slug] = key.split('/') as [string, string];
    scored.push({
      score: overlap,
      href: pathFn(lang, `${category}/${slug}/`),
      label: other.h1 || other.title,
    });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label))
    .slice(0, limit)
    .map(({ href, label }) => ({ href, label }));
}
