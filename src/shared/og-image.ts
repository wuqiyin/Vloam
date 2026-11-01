import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export type OgTheme = {
  brand: string;
  /** Keep under ~48 chars so a single SVG text line fits. */
  tagline: string;
  bgFrom: string;
  bgTo: string;
  iconRelativePath: string;
};

const WIDTH = 1200;
const HEIGHT = 675;

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** Build a 1200×675 JPEG OG card from brand colors + app icon. */
export async function renderOgJpeg(theme: OgTheme): Promise<Buffer> {
  const iconPath = path.join(process.cwd(), theme.iconRelativePath);
  if (!fs.existsSync(iconPath)) {
    throw new Error(`OG icon missing: ${iconPath}`);
  }

  const brand = escapeXml(theme.brand);
  const tagline = escapeXml(theme.tagline);

  const background = Buffer.from(`<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${theme.bgFrom}"/>
      <stop offset="100%" stop-color="${theme.bgTo}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <circle cx="1040" cy="120" r="220" fill="#ffffff" fill-opacity="0.06"/>
  <circle cx="160" cy="560" r="180" fill="#ffffff" fill-opacity="0.05"/>
</svg>`);

  const icon = await sharp(iconPath)
    .resize(196, 196, { fit: 'cover' })
    .png()
    .toBuffer();

  const roundedIcon = await sharp(icon)
    .composite([
      {
        input: Buffer.from(
          `<svg width="196" height="196"><rect width="196" height="196" rx="44" ry="44" fill="#fff"/></svg>`,
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  const copy = Buffer.from(`<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <text x="360" y="290" fill="#ffffff" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="72" font-weight="700">${brand}</text>
  <text x="360" y="370" fill="rgba(255,255,255,0.9)" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="32" font-weight="500">${tagline}</text>
  <rect x="360" y="540" width="220" height="44" rx="22" fill="#ffffff" fill-opacity="0.14"/>
  <text x="470" y="569" text-anchor="middle" fill="#ffffff" font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="20" font-weight="600">vloam.com</text>
</svg>`);

  return sharp(background)
    .composite([
      { input: roundedIcon, left: 100, top: 240 },
      { input: await sharp(copy).png().toBuffer(), left: 0, top: 0 },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toBuffer();
}
