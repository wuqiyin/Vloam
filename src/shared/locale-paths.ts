import { locales, localeNames, type Locale } from '../vloamclip/i18n/config';
import { localePath as clipLocalePath } from '../vloamclip/i18n/ui';
import { swapLocalePath } from './locale-switch';

export type LocalePathFn = (lang: Locale, path?: string) => string;

/** Absolute-path map for every shell locale of a page (e.g. `features/`). */
export function shellAlternatePaths(
  restPath = '',
  pathFn: LocalePathFn = clipLocalePath,
): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const loc of locales) {
    out[loc] = pathFn(loc, restPath);
  }
  return out;
}

/** All locales — trust, SEO long-form, and shell share the same cluster. */
export const TRUST_INDEX_LOCALES = locales;

export function contentAlternatePaths(
  restPath: string,
  pathFn: LocalePathFn = clipLocalePath,
): Record<Locale, string> {
  return shellAlternatePaths(restPath, pathFn);
}

export function trustAlternatePaths(
  slug: 'about' | 'privacy' | 'terms' | 'contact',
  pathFn: LocalePathFn = clipLocalePath,
): Record<Locale, string> {
  return shellAlternatePaths(`${slug}/`, pathFn);
}

export function trustPagePath(
  lang: Locale,
  slug: 'about' | 'privacy' | 'terms' | 'contact',
  pathFn: LocalePathFn = clipLocalePath,
): string {
  return pathFn(lang, `${slug}/`);
}

export function localeSwitcherLinks(pathname: string): Array<{
  code: Locale;
  href: string;
  label: string;
}> {
  return locales.map((code) => ({
    code,
    href: swapLocalePath(pathname, code),
    label: localeNames[code],
  }));
}
