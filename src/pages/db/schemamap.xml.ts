import { createLandingSchemaMap } from '@shared/seo-routes';
import { dbSeo } from '@shared/site-seo';

export const prerender = true;

export const GET = createLandingSchemaMap(dbSeo);
