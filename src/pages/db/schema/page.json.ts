import { createLandingSchemaEndpoint } from '@shared/seo-routes';
import { dbSeo } from '@shared/site-seo';
import { dbLandingDeps } from '@vloamdb/lib/landing-deps';

export const prerender = true;

export const GET = createLandingSchemaEndpoint(dbSeo, dbLandingDeps());
