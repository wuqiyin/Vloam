import { createLandingIndexNowKeyRoute } from '@shared/seo-routes';
import { clipSeo, dbSeo } from '@shared/site-seo';

export const prerender = true;

export function getStaticPaths() {
  return [{ params: { key: clipSeo.indexNowKey } }, { params: { key: dbSeo.indexNowKey } }];
}

const clipHandler = createLandingIndexNowKeyRoute(clipSeo);
const dbHandler = createLandingIndexNowKeyRoute(dbSeo);

export const GET = (ctx: { params: { key?: string } }) => {
  if (ctx.params.key === dbSeo.indexNowKey) return dbHandler(ctx as never);
  return clipHandler(ctx as never);
};
