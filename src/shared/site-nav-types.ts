export type SiteNavLink = {
  href: string;
  label: string;
  isActive: boolean;
};

export type SiteNavLocaleLink = {
  code: string;
  href: string;
  label: string;
};

export type SiteNavConfig = {
  siteName: string;
  homeHref: string;
  links: SiteNavLink[];
  localeLinks: SiteNavLocaleLink[];
  currentLocale: string;
  langLabel: string;
  downloadHref: string;
  downloadLabel: string;
  navAria: string;
  menuLabel: string;
};
