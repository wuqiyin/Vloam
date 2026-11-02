import { isLocale, type Locale } from '../vloamclip/i18n/config';
import { localePath } from '../vloamclip/i18n/ui';

export type BreadcrumbLabels = {
  home: string;
  compare: string;
  features: string;
  guides: string;
  changelog: string;
};

export type BreadcrumbEntry = { name: string; item: string };

function localeFromPath(pathname: string): Locale {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] && isLocale(parts[0])) return parts[0];
  return 'en';
}

/** Build schema.org BreadcrumbList items from a pathname and page title. */
export function buildBreadcrumbEntries(
  siteUrl: string,
  pathname: string,
  pageTitle: string,
  labels: BreadcrumbLabels,
): BreadcrumbEntry[] {
  const origin = siteUrl.replace(/\/$/, '');
  const lang = localeFromPath(pathname);
  const homePath = localePath(lang);
  const abs = (path: string) => new URL(path, `${origin}/`).href;

  const entries: BreadcrumbEntry[] = [{ name: labels.home, item: abs(homePath) }];

  const category = categoryFromPath(pathname);
  if (category === 'alternatives') {
    const indexPath = localePath(lang, 'alternatives/');
    if (pathname !== indexPath) {
      entries.push({ name: labels.compare, item: abs(indexPath) });
    }
  } else if (category === 'features') {
    const indexPath = localePath(lang, 'features/');
    if (pathname !== indexPath) {
      entries.push({ name: labels.features, item: abs(indexPath) });
    }
  } else if (category === 'guides' || category === 'articles') {
    const indexPath = localePath(lang, `${category}/`);
    if (pathname !== indexPath) {
      entries.push({ name: labels.guides, item: abs(indexPath) });
    }
  } else if (category === 'changelog') {
    const indexPath = localePath(lang, 'changelog/');
    if (pathname !== indexPath) {
      entries.push({ name: labels.changelog, item: abs(indexPath) });
    }
  } else if (category === 'mysql-hub') {
    /* zh-only hub — home → hub title only */
  } else if (category === 'clip-hub') {
    /* zh-only hub */
  }

  entries.push({ name: pageTitle, item: abs(pathname.endsWith('/') ? pathname : `${pathname}/`) });
  return entries;
}

function categoryFromPath(pathname: string): string | null {
  if (/\/mysql-client\/?$/.test(pathname) || /\/mysql客户端\/?$/.test(pathname)) return 'mysql-hub';
  if (/\/clipboard-manager\/?$/.test(pathname) || /\/剪贴板管理器\/?$/.test(pathname)) return 'clip-hub';
  if (/\/alternatives(\/|$)/.test(pathname)) return 'alternatives';
  if (/\/features(\/|$)/.test(pathname)) return 'features';
  if (/\/guides(\/|$)/.test(pathname)) return 'guides';
  if (/\/articles(\/|$)/.test(pathname)) return 'articles';
  if (/\/changelog\/?$/.test(pathname)) return 'changelog';
  return null;
}
