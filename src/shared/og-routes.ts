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
  return landingPages(config)
    .filter((page) => page.path !== '/clip/' && page.path !== '/clip' && page.path !== '/')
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
