/** Detect product prefix from a built page path (`clip` | `db`). */
export function productFromPath(path: string): 'clip' | 'db' {
  const clean = path.replace(/^\/|\/$/g, '');
  const parts = clean.split('/').filter(Boolean);
  if (parts.length === 0) return 'clip';
  // `/zh/db/...` or `/db/...` or `/zh/clip/...` or `/clip/...`
  if (parts[0] === 'db' || parts[0] === 'clip') return parts[0];
  if (parts[1] === 'db' || parts[1] === 'clip') return parts[1];
  return 'clip';
}

/** Path param for `/{product}/og/{slug}.jpg` routes. */
export function ogSlugFromPath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '');
  const product = productFromPath(path);

  if (clean === product) return 'index';
  const langHomeMatch = clean.match(new RegExp(`^([a-z]{2})\\/${product}$`));
  if (langHomeMatch) return langHomeMatch[1]!;
  const langSubMatch = clean.match(new RegExp(`^([a-z]{2})\\/${product}\\/(.+)$`));
  if (langSubMatch) return `${langSubMatch[1]}/${langSubMatch[2]}`;
  const productSubMatch = clean.match(new RegExp(`^${product}\\/(.+)$`));
  if (productSubMatch) return productSubMatch[1]!;
  return clean;
}

/** Root-relative OG image URL for a built page path. */
export function ogImagePathFromPagePath(path: string): string {
  const clean = path.replace(/^\/|\/$/g, '');
  const product = productFromPath(path);
  if (clean === product || clean === '') return `/${product}/og.jpg`;
  const slug = ogSlugFromPath(path);
  return `/${product}/og/${slug}.jpg`;
}

/** Path param for markdown alternates. */
export function mdSlugFromPath(path: string): string {
  return path.replace(/^\/|\/$/g, '');
}
