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

export const CLIP_SEO_PAGES: Record<string, LocalizedPage> = {
  'alternatives/system-clipboard': assemble('alternatives/system-clipboard', systemClipboardPage),
  'alternatives/paste': assemble('alternatives/paste', pasteAppPage),
  'alternatives/ditto': assemble('alternatives/ditto', dittoPage),
  'alternatives/clipclip': assemble('alternatives/clipclip', clipclipPage),
  'alternatives/copyq': assemble('alternatives/copyq', copyqPage),
  'features/paste-queue': assemble('features/paste-queue', pasteQueuePage),
  'features/clipboard-history': assemble('features/clipboard-history', clipboardHistoryPage),
  'features/favorites': assemble('features/favorites', favoritesPage),
  'features/shortcuts': assemble('features/shortcuts', shortcutsPage),
  'features/content-preview': assemble('features/content-preview', contentPreviewPage),
  'features/privacy': assemble('features/privacy', privacyPage),
  'features/tray-and-window': assemble('features/tray-and-window', trayAndWindowPage),
  'guides/clipboard-beyond-system': assemble('guides/clipboard-beyond-system', clipboardBeyondSystemGuide),
  'guides/clipboard-manager-mac': assemble('guides/clipboard-manager-mac', clipboardManagerMacGuide),
  'guides/clipboard-manager-windows': assemble(
    'guides/clipboard-manager-windows',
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
