import { localePath, type Lang } from '../i18n/ui';
import { localeSwitcherLinks } from '../../shared/locale-paths';
import { isLocale } from '../i18n/config';
import type { SiteFooterConfig } from '../../shared/site-footer-types';
import { aboutLegalLinks, linksToFooterProduct, type SiteLinkItem } from '../../shared/site-footer-types';
import type { SiteNavConfig } from '../../shared/site-nav-types';
import { TRUST_OPERATOR } from '../../shared/trust-content';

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
  clipHub?: { heading: string };
  footer: {
    tagline: string;
    productTitle: string;
    legalTitle: string;
    downloadTitle: string;
    pricing: string;
    feedback: string;
    privacy: string;
    terms: string;
    contact: string;
    familyTitle: string;
    familyLabel: string;
    familyNote: string;
  };
  download: { macShort: string; winShort: string };
};

function sectionActive(pathname: string, section: string): boolean {
  const path = pathname.replace(/\/$/, '') || '/';
  const parts = path.split('/').filter(Boolean);
  let start = parts[0] && isLocale(parts[0]) ? 1 : 0;
  if (parts[start] === 'clip') start += 1;
  const sectionPart = parts[start];
  if (!section) return !sectionPart;
  return sectionPart === section;
}

export function buildSiteLinks(lang: Lang, t: SiteUi, pathname: string): SiteLinkItem[] {
  const homeLabel = lang === 'zh' ? '首页' : 'Home';
  return [
    {
      key: 'home',
      href: localePath(lang),
      label: homeLabel,
      isActive: sectionActive(pathname, ''),
    },
    {
      key: 'guides',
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

export function buildSiteNav(lang: Lang, t: SiteUi, pathname: string): SiteNavConfig {
  const home = localePath(lang);
  const links = buildSiteLinks(lang, t, pathname);

  return {
    siteName: 'VloamClip',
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

  const productLinks = linksToFooterProduct(links);
  if (t.clipHub?.heading) {
    productLinks.push({
      key: 'clipboard-manager',
      href: localePath(lang, 'clipboard-manager/'),
      label: t.clipHub.heading,
      isActive: sectionActive(pathname, 'clipboard-manager'),
    });
  }

  return {
    siteName: 'VloamClip',
    tagline: t.footer.tagline,
    productTitle: t.footer.productTitle,
    legalTitle: t.footer.legalTitle,
    downloadTitle: t.footer.downloadTitle,
    productLinks,
    legalLinks: aboutLegalLinks(links, {
      about: t.nav.about,
      privacy: t.footer.privacy,
      terms: t.footer.terms,
      contact: t.footer.contact,
    }).map((link) => ({
      ...link,
      href: localePath(lang, `${link.key}/`),
      isActive: sectionActive(pathname, link.key),
    })),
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
    localeLinks: localeSwitcherLinks(pathname),
    currentLocale: lang,
    langLabel: t.lang.label,
    familyTitle: t.footer.familyTitle,
    familyLink: {
      href: lang === 'zh' ? '/zh/db/' : '/db/',
      label: t.footer.familyLabel,
      note: t.footer.familyNote,
    },
  };
}
