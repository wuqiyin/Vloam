import { createMarkdownEndpoint, gitLastmod } from '@jdevalk/astro-seo-graph';
import { mdSlugFromPath } from '@shared/page-paths';
import { markdownLandingEntries } from '@shared/seo-routes';
import { clipSeo, dbSeo, pageUrl, type LandingPageEntry } from '@shared/site-seo';
import {
  resolveLandingMarkdownBody,
  resolveLandingMeta,
  type LandingResolverDeps,
} from '@shared/landing-page-resolver';
import { clipLandingDeps } from '@vloamclip/lib/landing-deps';
import { dbLandingDeps } from '@vloamdb/lib/landing-deps';

export const prerender = true;

const clipDeps = clipLandingDeps();
const dbDeps = dbLandingDeps();

function depsFor(page: LandingPageEntry): { config: typeof clipSeo; deps: LandingResolverDeps } {
  if (page.path === '/db/' || page.path.startsWith('/db/') || /\/db\//.test(page.path)) {
    return { config: dbSeo, deps: dbDeps };
  }
  return { config: clipSeo, deps: clipDeps };
}

export function getStaticPaths() {
  const pages = [...markdownLandingEntries(clipSeo), ...markdownLandingEntries(dbSeo)];
  return pages.map((page) => ({
    params: { slug: mdSlugFromPath(page.path) },
  }));
}

export const GET = createMarkdownEndpoint({
  entries: async () => [...markdownLandingEntries(clipSeo), ...markdownLandingEntries(dbSeo)],
  paramName: 'slug',
  mapper: (page, slug) => {
    if (mdSlugFromPath(page.path) !== slug) return null;
    const { config, deps } = depsFor(page);
    const meta = resolveLandingMeta(page, deps);
    const last = gitLastmod(page.sourceFile) ?? undefined;
    return {
      frontmatter: {
        title: meta.title,
        canonical: pageUrl(config, page.path),
        description: meta.description,
        author: meta.author ?? config.siteName,
        pubDate: meta.publishedDate,
        updatedDate: meta.updatedDate ?? last,
        tags: [config.siteName, page.id],
      },
      body: resolveLandingMarkdownBody(page, deps),
    };
  },
});
