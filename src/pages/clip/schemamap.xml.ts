import { createLandingSchemaMap } from '@shared/seo-routes';
import { clipSeo } from '@shared/site-seo';

export const prerender = true;

export const GET = createLandingSchemaMap(clipSeo);
