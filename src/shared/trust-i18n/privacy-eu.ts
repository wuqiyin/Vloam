import type { TrustPageContent } from '../trust-types';
import { EU_LOCALES, type EuLocale } from './eu-trust-context';
import { assemblePage } from './eu-trust-assemble';
import { PRIVACY_META, PRIVACY_SECTION_DEFS } from './privacy-section-defs';

export function buildPrivacyEu(locale: EuLocale): TrustPageContent {
  return assemblePage(locale, PRIVACY_META, PRIVACY_SECTION_DEFS);
}

export const privacyEuPages: Record<EuLocale, TrustPageContent> = Object.fromEntries(
  EU_LOCALES.map((locale) => [locale, buildPrivacyEu(locale)]),
) as Record<EuLocale, TrustPageContent>;
