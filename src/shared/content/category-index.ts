import type { ContentPageData } from './types';
import type { Locale } from '../../vloamclip/i18n/config';
import { pickLocalized, type LocalizedPage } from './localized';

export type IndexItem = {
  href: string;
  kicker: string;
  title: string;
  description: string;
  publishedDate?: string;
  readingMinutes?: number;
};

export function indexFromPages(
  pages: Record<string, LocalizedPage>,
  category: 'features' | 'alternatives' | 'guides' | 'articles',
  lang: Locale,
  pathFor: (lang: Locale, category: string, slug: string) => string,
): IndexItem[] {
  return Object.entries(pages)
    .filter(([key]) => key.startsWith(`${category}/`))
    .filter(([, localized]) => Boolean(localized[lang]))
    .map(([, localized]) => pickLocalized(localized, lang))
    .sort(
      (a, b) =>
        (a.order ?? 100) - (b.order ?? 100) || a.h1.localeCompare(b.h1, lang),
    )
    .map((page) => ({
      href: pathFor(lang, page.category, page.slug),
      kicker: page.kicker,
      title: page.h1,
      description: page.lead,
      publishedDate: page.publishedDate,
      readingMinutes: page.readingMinutes,
    }));
}
