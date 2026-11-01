import { createLandingMarkdownEndpoint, markdownLandingEntries } from '@shared/seo-routes';
import { clipSeo } from '@shared/site-seo';
import { mdSlugFromPath } from '@shared/page-paths';
import { clipLandingDeps } from '@vloamclip/lib/landing-deps';

export const prerender = true;

export function getStaticPaths() {
  return markdownLandingEntries(clipSeo).map((page) => ({
    params: { slug: mdSlugFromPath(page.path) },
  }));
}

export const GET = createLandingMarkdownEndpoint(clipSeo, clipLandingDeps());
