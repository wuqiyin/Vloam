/** URLs that should not appear in auto-generated llms.txt. */
export function llmsTxtPageFilter(url: string): boolean {
  if (url.includes('/404')) return false;
  if (/google/i.test(url)) return false;
  if (/BingSiteAuth/i.test(url)) return false;
  if (/\.txt$/i.test(url)) return false;
  if (/\.md$/i.test(url)) return false;
  if (url.includes('/schema/')) return false;
  if (url.includes('/schemamap')) return false;
  if (url.includes('/.well-known/')) return false;
  if (url.includes('/okf.tar.gz')) return false;
  if (url.includes('/og/') || url.endsWith('/og.jpg')) return false;
  if (url.includes('/feed.xml')) return false;
  // Include every locale — shell + trust + SEO long-form are fully authored.
  return true;
}
