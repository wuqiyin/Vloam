import { execFileSync } from 'node:child_process';
import rss from '@astrojs/rss';
import {
  createIndexNowKeyRoute,
  createMarkdownEndpoint,
  createSchemaEndpoint,
  createSchemaMap,
  gitLastmod,
} from '@jdevalk/astro-seo-graph';
import { readChangelog } from './content/read-changelog';
import {
  mdSlugFromPath,
  resolveLandingGraphPieces,
  resolveLandingMarkdownBody,
  resolveLandingMeta,
  type LandingResolverDeps,
} from './landing-page-resolver';
import {
  landingPages,
  pageUrl,
  type LandingPageEntry,
  type SiteSeoConfig,
} from './site-seo';

/** Bulk config/header commits that shouldn't reset content lastmod dates. */
const BULK_COMMITS = ['91315f1', 'b76d4c4'];

function isShallowRepo(): boolean {
  try {
    return (
      execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
        encoding: 'utf-8',
      }).trim() === 'true'
    );
  } catch {
    return true;
  }
}

export function sitemapFilter(page: string) {
  return ![
    '/og.jpg',
    '/og/',
    '/404',
    '.md',
    '/schema/',
    '/schemamap',
    '/feed.xml',
    '/.well-known/',
    '.txt',
    'okf.tar.gz',
  ].some((part) => page.includes(part));
}

export function sitemapSerialize(config: SiteSeoConfig) {
  const pages = landingPages(config);
  const shallow = isShallowRepo();
  const changelogSite = config.product === 'db' ? 'vloamdb' : 'vloamclip';
  const latestChangelogDate = readChangelog(changelogSite).entries[0]?.date;

  return (item: { url: string; lastmod?: string }) => {
    const pathname = new URL(item.url).pathname;
    const match = pages.find((p) => p.path === pathname || (pathname === '' && p.path === '/'));
    if (match) {
      const fallbackStr =
        match.lastmodFallback ??
        (match.sourceFile === 'public/changelog.json' ? latestChangelogDate : undefined);

      if (shallow && fallbackStr) {
        item.lastmod = new Date(fallbackStr).toISOString();
        return item;
      }

      const last = gitLastmod(match.sourceFile, { excludeCommits: BULK_COMMITS });
      if (last) {
        item.lastmod = last.toISOString();
      } else if (fallbackStr) {
        item.lastmod = new Date(fallbackStr).toISOString();
      }
    }
    return item;
  };
}

export function createLandingSchemaEndpoint(config: SiteSeoConfig, deps: LandingResolverDeps) {
  return createSchemaEndpoint({
    entries: async () => landingPages(config),
    mapper: (page) => resolveLandingGraphPieces(page, deps),
  });
}

export function createLandingSchemaMap(config: SiteSeoConfig) {
  const product = config.product ?? 'clip';
  const last = gitLastmod(`${config.srcPagesRoot}/${product}/index.astro`) ?? new Date();
  return createSchemaMap({
    siteUrl: config.siteUrl,
    entries: [{ path: `/${product}/schema/page.json`, lastModified: last }],
  });
}

export function createLandingApiCatalog(config: SiteSeoConfig) {
  // Hand-rolled: createApiCatalog absolutizes `type` media types into
  // https://host/application/rss+xml which is invalid. Keep anchors absolute
  // and type values as bare media-type / schema.org URIs.
  const site = config.siteUrl.replace(/\/+$/, '');
  const abs = (path: string) => `${site}${path.startsWith('/') ? path : `/${path}`}`;

  return async () => {
    const linkset = [
      {
        anchor: abs('/schema/page.json'),
        type: [{ href: 'https://schema.org/WebPage' }],
      },
      { anchor: abs('/schemamap.xml') },
      {
        anchor: abs('/feed.xml'),
        type: [{ href: 'application/rss+xml' }],
      },
      {
        anchor: abs('/llms.txt'),
        type: [{ href: 'text/plain' }],
      },
      {
        anchor: abs('/okf.tar.gz'),
        type: [{ href: 'application/okf-bundle+gzip' }],
      },
      {
        anchor: abs('/.well-known/ai-catalog.json'),
        type: [{ href: 'application/json' }],
      },
    ];

    return new Response(JSON.stringify({ linkset }, null, 2), {
      headers: {
        'Content-Type': 'application/linkset+json',
        'Cache-Control': 'max-age=300',
        'X-Robots-Tag': 'noindex, follow',
      },
    });
  };
}

export function createLandingIndexNowKeyRoute(config: SiteSeoConfig) {
  return createIndexNowKeyRoute({ key: config.indexNowKey });
}

export function markdownLandingEntries(config: SiteSeoConfig): LandingPageEntry[] {
  return landingPages(config);
}

export function createLandingMarkdownEndpoint(config: SiteSeoConfig, deps: LandingResolverDeps) {
  return createMarkdownEndpoint({
    entries: async () => markdownLandingEntries(config),
    paramName: 'slug',
    mapper: (page, slug) => {
      if (mdSlugFromPath(page.path) !== slug) return null;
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
}

export async function renderLandingRss(
  config: SiteSeoConfig,
  deps: LandingResolverDeps,
  context: { site?: URL | string | undefined },
) {
  // Feed stays English-canonical: full multilingual dumps confuse readers and
  // duplicate the sitemap / llms.txt discovery surfaces.
  const pages = landingPages(config).filter((page) => page.id === 'en');
  return rss({
    title: config.siteName,
    description: resolveLandingMeta(pages[0]!, deps).description,
    site: context.site ?? config.siteUrl,
    items: pages.map((page) => {
      const meta = resolveLandingMeta(page, deps);
      const last = gitLastmod(page.sourceFile) ?? new Date();
      return {
        title: meta.title,
        description: meta.description,
        link: page.path,
        pubDate: last,
        content: resolveLandingMarkdownBody(page, deps),
      };
    }),
    customData: `<language>en-us</language>`,
  });
}

export type { LandingPageEntry, LandingResolverDeps };
