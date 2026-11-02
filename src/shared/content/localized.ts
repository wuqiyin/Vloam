import { locales, type Locale } from '../../vloamclip/i18n/config';
import type { ContentPageData } from './types';

/** Every shell locale may carry a full ContentPageData; en is required. */
export type LocalizedPage = { en: ContentPageData } & Partial<
  Record<Exclude<Locale, 'en'>, ContentPageData>
>;

export function pickLocalized(page: LocalizedPage, lang: Locale): ContentPageData {
  return page[lang] ?? page.en;
}

/** Locales that have native copy for this page (always includes `en`). */
export function localesForPage(page: LocalizedPage): Locale[] {
  return locales.filter((loc) => loc === 'en' || page[loc] != null);
}

/** True when `lang` has its own ContentPageData (not EN fallback). */
export function hasNativeLocale(page: LocalizedPage, lang: Locale): boolean {
  return lang === 'en' || page[lang] != null;
}

export function mergeLocalePages(
  base: { en: ContentPageData; zh: ContentPageData },
  extras: Partial<Record<Exclude<Locale, 'en' | 'zh'>, ContentPageData>>,
): LocalizedPage {
  return { en: base.en, zh: base.zh, ...extras };
}
