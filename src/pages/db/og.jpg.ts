import { renderOgJpeg } from '@shared/og-image';

export const prerender = true;

export async function GET() {
  const jpeg = await renderOgJpeg({
    brand: 'VloamDb',
    tagline: 'Lean MySQL client for everyday developer work',
    bgFrom: '#3d6eb5',
    bgTo: '#1c2430',
    iconRelativePath: 'public/vloamdb/appicon.png',
  });

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
