/** Path param for `/clip/og/{slug}.jpg` routes. */
export function ogSlugFromPath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '');
  if (clean === 'clip') return 'index';
  const langHomeMatch = clean.match(/^([a-z]{2})\/clip$/);
  if (langHomeMatch) return langHomeMatch[1];
  const langSubMatch = clean.match(/^([a-z]{2})\/clip\/(.+)$/);
  if (langSubMatch) return `${langSubMatch[1]}/${langSubMatch[2]}`;
  const clipSubMatch = clean.match(/^clip\/(.+)$/);
  if (clipSubMatch) return clipSubMatch[1];
  return clean;
}

/** Root-relative OG image URL for a built page path. */
export function ogImagePathFromPagePath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '');
  if (clean === 'clip' || clean === '') return '/clip/og.jpg';
  const slug = ogSlugFromPath(path);
  return `/clip/og/${slug}.jpg`;
}

/** Path param for markdown alternates. */
export function mdSlugFromPath(path: string): string {
  return path.replace(/^\/|\/$/g, '');
}
