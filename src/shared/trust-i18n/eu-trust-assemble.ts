import type { TrustPageContent, TrustSection } from '../trust-types';
import { baseCtx, fill, UPDATED, type EuLocale } from './eu-trust-context';

export type PageCopy = {
  title: string;
  description: string;
  heading: string;
  sections: { h: string; b: string }[];
};

export type SectionDef = {
  h: Record<EuLocale, string>;
  b: Record<EuLocale, string>;
};

export function assemblePage(
  locale: EuLocale,
  meta: Record<EuLocale, { title: string; description: string; heading: string }>,
  sectionDefs: SectionDef[],
): TrustPageContent {
  const ctx = baseCtx(locale);
  const m = meta[locale];
  const sections: TrustSection[] = sectionDefs.map((def) => ({
    heading: def.h[locale],
    body: fill(def.b[locale], ctx),
  }));
  return {
    title: m.title,
    description: fill(m.description, ctx),
    heading: m.heading,
    updated: UPDATED,
    sections,
  };
}
