import type { ContentPageData } from '../../shared/content/types';
import type { LocalizedPage } from '../../shared/content/localized';
import {
  clipboardBeyondSystemGuide,
  clipboardManagerMacGuide,
  systemClipboardPage,
} from './seo-pages-extra';
import { clipboardWindowsGuide, dittoPage, pasteAppPage } from './seo-pages-discovery';
import { clipclipPage, copyqPage } from './seo-pages-competitors-clip';
import {
  clipboardHistoryPage,
  contentPreviewPage,
  favoritesPage,
  pasteQueuePage,
  privacyPage,
  shortcutsPage,
  trayAndWindowPage,
} from './seo-pages-features';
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

function assemble(key: string, base: EnZh): LocalizedPage {
  const out: LocalizedPage = { en: base.en, zh: base.zh };
  for (const [loc, pack] of Object.entries(EU_PACKS)) {
    const page = pack?.[key];
    if (page) (out as Record<string, ContentPageData>)[loc] = page;
  }
  return out;
}

function assembleArticle(key: string, base: EnZh): LocalizedPage {
  const assembled = assemble(key, base);
  const out: LocalizedPage = {} as LocalizedPage;
  for (const [loc, page] of Object.entries(assembled)) {
    if (page) {
      (out as Record<string, ContentPageData>)[loc] = {
        ...page,
        category: 'articles',
      };
    }
  }
  return out;
}

export const CLIP_SEO_PAGES: Record<string, LocalizedPage> = {
  'articles/clipboard-beyond-system': assembleArticle('guides/clipboard-beyond-system', clipboardBeyondSystemGuide),
  'articles/clipboard-manager-mac': assembleArticle('guides/clipboard-manager-mac', clipboardManagerMacGuide),
  'articles/clipboard-manager-windows': assembleArticle('guides/clipboard-manager-windows', clipboardWindowsGuide),
};

export function getClipPage(key: string, lang: Locale): ContentPageData | undefined {
  const page = CLIP_SEO_PAGES[key];
  if (!page) return undefined;
  return page[lang] ?? page.en;
}

export function clipPageKeys(): string[] {
  return Object.keys(CLIP_SEO_PAGES);
}
