import { locales, localeNames, type Locale } from '../vloamclip/i18n/config';
import { localePath } from '../vloamclip/i18n/ui';
import { swapLocalePath } from './locale-switch';

/** Absolute-path map for every shell locale of a page (e.g. `features/`). */
export function shellAlternatePaths(restPath = ''): Record<Locale, string> {
  const out = {} as Record<Locale, string>;
  for (const loc of locales) {
    out[loc] = localePath(loc, restPath);
  }
  return out;
}

/** All locales — trust, SEO long-form, and shell share the same cluster. */
export function contentAlternatePaths(restPath: string): Record<Locale, string> {
  return shellAlternatePaths(restPath);
}

export function trustPagePath(
  lang: Locale,
  slug: 'about' | 'privacy' | 'terms' | 'contact',
): string {
  return localePath(lang, `${slug}/`);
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
