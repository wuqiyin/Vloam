import type { LandingResolverDeps } from '@shared/landing-page-resolver';
import { dbSeo } from '@shared/site-seo';
import { DB_SEO_PAGES } from '../content/seo-pages';
import { useTranslations } from '../i18n/ui';

export function dbLandingDeps(): LandingResolverDeps {
  return {
    config: dbSeo,
    uiFor: (locale) => useTranslations(locale),
    trustProduct: 'vloamdb',
    seoPages: DB_SEO_PAGES,
  };
}
