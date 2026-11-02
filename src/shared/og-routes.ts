import { renderOgJpeg, type OgTheme } from './og-image';
import {
  landingPages,
  type LandingPageEntry,
  type SiteSeoConfig,
} from './site-seo';
import {
  ogSlugFromPath,
} from './page-paths';
import {
  resolveLandingOgTagline,
  type LandingResolverDeps,
} from './landing-page-resolver';

export function createOgStaticPaths(config: SiteSeoConfig, deps: LandingResolverDeps, theme: OgTheme) {
  const product = config.product ?? 'clip';
  const homePaths = new Set([
    '/',
    `/${product}/`,
    `/${product}`,
    ...['es', 'fr', 'de', 'pt', 'it', 'nl', 'pl', 'ro', 'zh'].map((l) => `/${l}/${product}/`),
  ]);
  return landingPages(config)
    .filter((page) => !homePaths.has(page.path))
    .map((page) => ({
      params: { slug: ogSlugFromPath(page.path) },
      props: {
        tagline: resolveLandingOgTagline(page, deps),
      },
    }));
}

export async function renderPageOgJpeg(theme: OgTheme, tagline: string): Promise<Buffer> {
  return renderOgJpeg({ ...theme, tagline });
}

export type OgPageProps = { tagline: string };
