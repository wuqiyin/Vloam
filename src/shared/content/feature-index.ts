import type { Locale } from '../../vloamclip/i18n/config';
import { pickLocalized, type LocalizedPage } from './localized';

export type FeatureIndexItem = {
  href: string;
  kicker: string;
  title: string;
  description: string;
  publishedDate?: string;
  readingMinutes?: number;
};

export function featureIndexFromPages(
  pages: Record<string, LocalizedPage>,
  lang: Locale,
  pathFor: (lang: Locale, slug: string) => string,
): FeatureIndexItem[] {
  return Object.entries(pages)
    .filter(([key]) => key.startsWith('features/'))
    .map(([, localized]) => pickLocalized(localized, lang))
    .map((page) => ({
      href: pathFor(lang, page.slug),
      kicker: page.kicker,
      title: page.h1,
      description: page.lead,
    }));
}
