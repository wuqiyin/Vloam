import { createLandingIndexNowKeyRoute } from '@shared/seo-routes';
import { clipSeo } from '@shared/site-seo';

export const prerender = true;

export function getStaticPaths() {
  return [{ params: { key: clipSeo.indexNowKey } }];
}

export const GET = createLandingIndexNowKeyRoute(clipSeo);
