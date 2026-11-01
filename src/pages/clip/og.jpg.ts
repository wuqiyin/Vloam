import { renderOgJpeg } from '@shared/og-image';

export const prerender = true;

export async function GET() {
  const jpeg = await renderOgJpeg({
    brand: 'VloamClip',
    tagline: 'Clipboard history, favorites, and paste queue',
    bgFrom: '#1f6b47',
    bgTo: '#0f1412',
    iconRelativePath: 'public/appicon.png',
  });

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
