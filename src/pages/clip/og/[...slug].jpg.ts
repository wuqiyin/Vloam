import { createOgStaticPaths, renderPageOgJpeg, type OgPageProps } from '@shared/og-routes';
import { clipSeo } from '@shared/site-seo';
import { clipLandingDeps } from '@vloamclip/lib/landing-deps';

export const prerender = true;

export function getStaticPaths() {
  return createOgStaticPaths(clipSeo, clipLandingDeps(), {
    brand: 'VloamClip',
    tagline: 'Clipboard history, favorites, and paste queue',
    bgFrom: '#1f6b47',
    bgTo: '#0f1412',
    iconRelativePath: 'public/appicon.png',
  });
}

export async function GET({ props }: { props: OgPageProps }) {
  const jpeg = await renderPageOgJpeg(
    {
      brand: 'VloamClip',
      tagline: props.tagline,
      bgFrom: '#1f6b47',
      bgTo: '#0f1412',
      iconRelativePath: 'public/appicon.png',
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
