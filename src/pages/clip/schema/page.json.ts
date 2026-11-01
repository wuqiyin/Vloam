import { createLandingSchemaEndpoint } from '@shared/seo-routes';
import { clipSeo } from '@shared/site-seo';
import { clipLandingDeps } from '@vloamclip/lib/landing-deps';

export const prerender = true;

export const GET = createLandingSchemaEndpoint(clipSeo, clipLandingDeps());
