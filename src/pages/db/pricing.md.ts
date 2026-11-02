import type { APIRoute } from 'astro';
import { renderPricingMarkdown } from '@vloamdb/lib/pricing-md';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(renderPricingMarkdown('en'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'public, max-age=3600',
    },
  });
