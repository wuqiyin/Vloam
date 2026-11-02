import type { ContentPageData } from '../../shared/content/types';
import type { LocalizedPage } from '../../shared/content/localized';
import { enrichSeoPage } from '../../shared/content/enrich-seo-page';
import { CLIP_PAGE_DATES, resolvePageDates } from '../../shared/content/page-dates';
import {
  clipboardBeyondSystemGuide,
  clipboardManagerMacGuide,
} from './seo-pages-extra';
import { clipboardWindowsGuide } from './seo-pages-discovery';
import { dePages } from './i18n/de-pages';
import { esPages } from './i18n/es-pages';
import { frPages } from './i18n/fr-pages';
import { itPages } from './i18n/it-pages';
import { nlPages } from './i18n/nl-pages';
import { plPages } from './i18n/pl-pages';
import { ptPages } from './i18n/pt-pages';
import { roPages } from './i18n/ro-pages';
import type { Locale } from '../i18n/config';

type EnZh = { en: ContentPageData; zh: ContentPageData };

const EU_PACKS: Partial<Record<Exclude<Locale, 'en' | 'zh'>, Record<string, ContentPageData>>> = {
  es: esPages,
  fr: frPages,
  de: dePages,
  pt: ptPages,
  it: itPages,
  nl: nlPages,
  pl: plPages,
  ro: roPages,
};

function enrichPage(page: ContentPageData, key: string, lang: Locale): ContentPageData {
  const dates = resolvePageDates(key, CLIP_PAGE_DATES);
  return enrichSeoPage(
    {
      ...page,
      publishedDate: dates?.publishedDate ?? page.publishedDate,
      updatedDate: dates?.updatedDate ?? page.updatedDate ?? dates?.publishedDate,
    },
    key,
    lang,
  );
}

/** EU packs still key guides/*; registry keys are articles/*. */
function assembleArticle(packKey: string, registryKey: string, base: EnZh): LocalizedPage {
  const out: LocalizedPage = {
    en: enrichPage({ ...base.en, category: 'articles' }, registryKey, 'en'),
    zh: enrichPage({ ...base.zh, category: 'articles' }, registryKey, 'zh'),
  };
  for (const [loc, pack] of Object.entries(EU_PACKS)) {
    const page = pack?.[packKey];
    if (page) {
      (out as Record<string, ContentPageData>)[loc] = enrichPage(
        { ...page, category: 'articles' },
        registryKey,
        loc as Locale,
      );
    }
  }
  return out;
}

export const CLIP_SEO_PAGES: Record<string, LocalizedPage> = {
  'articles/clipboard-beyond-system': assembleArticle(
    'guides/clipboard-beyond-system',
    'articles/clipboard-beyond-system',
    clipboardBeyondSystemGuide,
  ),
  'articles/clipboard-manager-mac': assembleArticle(
    'guides/clipboard-manager-mac',
    'articles/clipboard-manager-mac',
    clipboardManagerMacGuide,
  ),
  'articles/clipboard-manager-windows': assembleArticle(
    'guides/clipboard-manager-windows',
    'articles/clipboard-manager-windows',
    clipboardWindowsGuide,
  ),
};

export function getClipPage(key: string, lang: Locale): ContentPageData | undefined {
  const page = CLIP_SEO_PAGES[key];
  if (!page) return undefined;
  return page[lang] ?? page.en;
}

export function clipPageKeys(): string[] {
  return Object.keys(CLIP_SEO_PAGES);
}
