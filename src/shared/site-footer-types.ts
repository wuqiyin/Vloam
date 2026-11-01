import type { SiteNavLink, SiteLocaleLink } from './site-nav-types';

export type SiteLinkItem = SiteNavLink & { key: string };

export type SiteFooterConfig = {
  siteName: string;
  tagline: string;
  productTitle: string;
  legalTitle: string;
  downloadTitle: string;
  productLinks: SiteLinkItem[];
  legalLinks: SiteLinkItem[];
  downloadMac: string;
  downloadWin: string;
  downloadMacLabel: string;
  downloadWinLabel: string;
  pricingHref: string;
  pricingLabel: string;
  feedbackHref: string;
  feedbackLabel: string;
  /** Support email shown in the footer (required for payment-processor reviews). */
  contactEmail: string;
  contactLabel: string;
  /** Crawlable language switcher links for search engine discovery across locales. */
  localeLinks?: SiteLocaleLink[];
  currentLocale?: string;
  langLabel?: string;
  /** Sister product in the Vloam family (cross-site link). */
  familyTitle?: string;
  familyLink?: {
    href: string;
    label: string;
    note: string;
  };
};

export function linksToFooterProduct(links: SiteLinkItem[]): SiteLinkItem[] {
  return links.filter((link) => link.key !== 'about');
}

export function aboutLegalLinks(links: SiteLinkItem[], labels: {
  about: string;
  privacy: string;
  terms: string;
  contact: string;
}): SiteLinkItem[] {
  const about = links.find((link) => link.key === 'about');
  return [
    about ?? { key: 'about', href: '/about/', label: labels.about, isActive: false },
    { key: 'contact', href: '/contact/', label: labels.contact, isActive: false },
    { key: 'privacy', href: '/privacy/', label: labels.privacy, isActive: false },
    { key: 'terms', href: '/terms/', label: labels.terms, isActive: false },
  ];
}
