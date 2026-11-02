import { createOgStaticPaths, renderPageOgJpeg, type OgPageProps } from '@shared/og-routes';
import { dbSeo } from '@shared/site-seo';
import { dbLandingDeps } from '@vloamdb/lib/landing-deps';

export const prerender = true;

export function getStaticPaths() {
  return createOgStaticPaths(dbSeo, dbLandingDeps(), {
    brand: 'VloamDb',
    tagline: 'Lean MySQL client for everyday developer work',
    bgFrom: '#3d6eb5',
    bgTo: '#1c2430',
    iconRelativePath: 'public/vloamdb/appicon.png',
  });
}

export async function GET({ props }: { props: OgPageProps }) {
  const jpeg = await renderPageOgJpeg(
    {
      brand: 'VloamDb',
      tagline: props.tagline,
      bgFrom: '#3d6eb5',
      bgTo: '#1c2430',
      iconRelativePath: 'public/vloamdb/appicon.png',
    },
    props.tagline,
  );

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
