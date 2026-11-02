import type { APIRoute } from 'astro';
import { prefixedLocales, type Locale } from '@vloamdb/i18n/config';
import { renderPricingMarkdown } from '@vloamdb/lib/pricing-md';

export const prerender = true;

export function getStaticPaths() {
  return prefixedLocales.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => {
  const lang = (params.lang as Locale) ?? 'en';
  return new Response(renderPricingMarkdown(lang === 'zh' ? 'zh' : 'en'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
