import { renderLandingRss } from '@shared/seo-routes';
import { dbSeo } from '@shared/site-seo';
import { dbLandingDeps } from '@vloamdb/lib/landing-deps';

export const prerender = true;

export async function GET(context: { site?: URL | string | undefined }) {
  return renderLandingRss(dbSeo, dbLandingDeps(), context);
}
