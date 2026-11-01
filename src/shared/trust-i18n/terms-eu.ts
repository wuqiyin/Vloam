import type { TrustPageContent } from '../trust-types';
import { EU_LOCALES, type EuLocale } from './eu-trust-context';
import { assemblePage, type SectionDef } from './eu-trust-assemble';
import { TERMS_META, TERMS_SECTION_DEFS } from './terms-section-defs';

export function buildTermsEu(locale: EuLocale): TrustPageContent {
  return assemblePage(locale, TERMS_META, TERMS_SECTION_DEFS);
}

export const termsEuPages: Record<EuLocale, TrustPageContent> = Object.fromEntries(
  EU_LOCALES.map((locale) => [locale, buildTermsEu(locale)]),
) as Record<EuLocale, TrustPageContent>;
