import { defaultLocale, isLocale, type Locale } from '../vloamclip/i18n/config';

/**
 * Swap the locale prefix on a pathname for language-switcher links.
 * English is unprefixed; other locales use `/{code}/…`.
 * Product prefixes (`clip`, `db`) are preserved across swaps.
 */
export function swapLocalePath(pathname: string, target: Locale): string {
  const is404 = pathname === '/404' || pathname === '/404/';
  if (is404) {
    return target === defaultLocale ? '/' : `/${target}/`;
  }

  let path = pathname;
  if (!path.endsWith('/')) path = `${path}/`;

  const parts = path.split('/').filter(Boolean);
  const rest =
    parts.length > 0 && isLocale(parts[0]!)
      ? parts.slice(1).join('/')
      : parts.join('/');

  // Clipboard-manager hub (with or without /clip/ product prefix).
  if (
    /^clipboard-manager\/?$/.test(rest) ||
    /^clip\/clipboard-manager\/?$/.test(rest) ||
    rest === '剪贴板管理器'
  ) {
    return target === defaultLocale ? '/clip/clipboard-manager/' : `/${target}/clip/clipboard-manager/`;
  }

  if (target === defaultLocale) {
    return rest ? `/${rest}/` : '/';
  }

  return rest ? `/${target}/${rest}/` : `/${target}/`;
}

/** Strip a leading locale prefix from a pathname (no leading/trailing slash). */
export function stripLocaleFromPath(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return '';
  if (isLocale(parts[0]!)) return parts.slice(1).join('/');
  return parts.join('/');
}
