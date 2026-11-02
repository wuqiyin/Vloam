import { localePath, type Lang } from '../i18n/ui';
import { localeSwitcherLinks } from '@shared/locale-paths';
import { isLocale } from '../i18n/config';
import type { SiteFooterConfig } from '@shared/site-footer-types';
import { linksToFooterProduct, type SiteLinkItem } from '@shared/site-footer-types';
import type { SiteNavConfig } from '@shared/site-nav-types';
import { TRUST_OPERATOR } from '@shared/trust-content';

type SiteUi = {
  nav: {
    features: string;
    compare: string;
    guides: string;
    changelog: string;
    about: string;
    try: string;
    menu: string;
    aria: string;
  };
  lang: { label: string };
  footer: {
    tagline: string;
    productTitle: string;
    guidesTitle: string;
    legalTitle: string;
    downloadTitle: string;
    pricing: string;
    feedback: string;
    privacy: string;
    terms: string;
    about: string;
    contact: string;
    familyTitle: string;
    familyLabel: string;
    familyNote: string;
  };
  download: { macShort: string; winShort: string };
};

function studioPath(lang: Lang, path = '') {
  const clean = path.replace(/^\//, '');
  if (lang === 'en') return clean ? `/${clean}` : '/';
  return clean ? `/${lang}/${clean}` : `/${lang}/`;
}

function sectionActive(pathname: string, section: string): boolean {
  const path = pathname.replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  let start = parts[0] && isLocale(parts[0]) ? 1 : 0;
  // Skip product segment (`db`) so `/db/features/` and `/zh/db/features/` both match.
  if (parts[start] === 'db') start += 1;
  const sectionPart = parts[start];
  if (!section) return !sectionPart;
  return sectionPart === section;
}

export function buildSiteLinks(lang: Lang, t: SiteUi, pathname: string): SiteLinkItem[] {
  const homeLabel = lang === 'zh' ? '首页' : 'Home';
  // Primary nav: home, articles (guides), changelog — compare/features stay reachable via content links.
  return [
    {
      key: 'home',
      href: localePath(lang),
      label: homeLabel,
      isActive: sectionActive(pathname, ''),
    },
    {
      key: 'articles',
      href: localePath(lang, 'articles/'),
      label: t.nav.guides,
      isActive: sectionActive(pathname, 'articles'),
    },
    {
      key: 'changelog',
      href: localePath(lang, 'changelog/'),
      label: t.nav.changelog,
      isActive: sectionActive(pathname, 'changelog'),
    },
  ];
}

/** Cornerstone articles permanently linked from the footer for internal equity. */
export function buildFooterGuideLinks(lang: Lang): SiteLinkItem[] {
  const items =
    lang === 'zh'
      ? [
          { key: 'hub', path: 'mysql-client/', label: 'MySQL 客户端下载' },
          { key: 'recs', path: 'articles/mysql-client-recommendations/', label: '6 款客户端怎么选' },
          { key: 'mac', path: 'articles/mysql-client-mac/', label: 'Mac MySQL 客户端' },
          { key: 'win', path: 'articles/mysql-client-windows/', label: 'Windows MySQL 客户端' },
          { key: 'navicat', path: 'alternatives/navicat/', label: 'Navicat 替代' },
          { key: 'dbeaver', path: 'alternatives/dbeaver/', label: 'DBeaver 替代' },
        ]
      : [
          { key: 'hub', path: 'mysql-client/', label: 'MySQL client download' },
          { key: 'recs', path: 'articles/mysql-client-recommendations/', label: 'Best MySQL clients 2026' },
          { key: 'mac', path: 'articles/mysql-client-mac/', label: 'MySQL client for Mac' },
          { key: 'win', path: 'articles/mysql-client-windows/', label: 'MySQL client for Windows' },
          { key: 'navicat', path: 'alternatives/navicat/', label: 'Navicat alternative' },
          { key: 'dbeaver', path: 'alternatives/dbeaver/', label: 'DBeaver alternative' },
        ];
  return items.map((item) => ({
    key: item.key,
    href: localePath(lang, item.path),
    label: item.label,
    isActive: false,
  }));
}

export function buildSiteNav(lang: Lang, t: SiteUi, pathname: string): SiteNavConfig {
  const home = localePath(lang);
  const links = buildSiteLinks(lang, t, pathname);

  return {
    siteName: 'VloamDb',
    homeHref: home,
    links,
    localeLinks: localeSwitcherLinks(pathname),
    currentLocale: lang,
    langLabel: t.lang.label,
    downloadHref: `${home}#pricing`,
    downloadLabel: t.nav.try,
    navAria: t.nav.aria,
    menuLabel: t.nav.menu,
  };
}

export function buildSiteFooter(
  lang: Lang,
  t: SiteUi,
  pathname: string,
  downloads: { mac: string; win: string },
): SiteFooterConfig {
  const home = localePath(lang);
  const links = buildSiteLinks(lang, t, pathname);

  return {
    siteName: 'VloamDb',
    tagline: t.footer.tagline,
    productTitle: t.footer.productTitle,
    guidesTitle: t.footer.guidesTitle,
    legalTitle: t.footer.legalTitle,
    downloadTitle: t.footer.downloadTitle,
    productLinks: linksToFooterProduct(links),
    guideLinks: buildFooterGuideLinks(lang),
    legalLinks: [
      {
        key: 'about',
        href: studioPath(lang, 'about/'),
        label: t.footer.about,
        isActive: false,
      },
      {
        key: 'privacy',
        href: studioPath(lang, 'privacy/'),
        label: t.footer.privacy,
        isActive: false,
      },
      {
        key: 'terms',
        href: studioPath(lang, 'terms/'),
        label: t.footer.terms,
        isActive: false,
      },
    ],
    downloadMac: downloads.mac,
    downloadWin: downloads.win,
    downloadMacLabel: t.download.macShort,
    downloadWinLabel: t.download.winShort,
    pricingHref: `${home}#pricing`,
    pricingLabel: t.footer.pricing,
    feedbackHref: `${home}#feedback`,
    feedbackLabel: t.footer.feedback,
    contactEmail: TRUST_OPERATOR.emails.support,
    contactLabel: t.footer.contact,
    familyTitle: t.footer.familyTitle,
    familyLink: {
      href: lang === 'en' ? '/clip/' : `/${lang}/clip/`,
      label: t.footer.familyLabel,
      note: t.footer.familyNote,
    },
  };
}
