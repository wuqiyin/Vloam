import type { LandingResolverDeps } from '../../shared/landing-page-resolver';
import { clipSeo } from '../../shared/site-seo';
import { CLIP_SEO_PAGES } from '../content/seo-pages';
import { useTranslations } from '../i18n/ui';

export function clipLandingDeps(): LandingResolverDeps {
  return {
    config: clipSeo,
    // UI dictionaries are `as const`; resolver only needs structural string fields.
    uiFor: (locale) => useTranslations(locale) as unknown as ReturnType<LandingResolverDeps['uiFor']>,
    trustProduct: 'vloamclip',
    seoPages: CLIP_SEO_PAGES,
  };
}
