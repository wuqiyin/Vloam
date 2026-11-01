import { renderLandingRss } from '@shared/seo-routes';
import { clipSeo } from '@shared/site-seo';
import { clipLandingDeps } from '@vloamclip/lib/landing-deps';

export const prerender = true;

export async function GET(context: { site?: URL | string | undefined }) {
  return renderLandingRss(clipSeo, clipLandingDeps(), context);
}
