/**
 * Per-page publish / update dates for SEO pages.
 * Keep published dates staggered within the recent window and
 * updatedDate >= publishedDate. Bump updatedDate when refreshing a page.
 */
export type PageDates = { publishedDate: string; updatedDate: string };

/** Window: 2026-10-27 … 2026-11-02 (last 7 days from site refresh). */
export const DB_PAGE_DATES: Record<string, PageDates> = {
  'articles/mysql-client-mac': { publishedDate: '2026-10-27', updatedDate: '2026-11-01' },
  'articles/mysql-client-windows': { publishedDate: '2026-10-28', updatedDate: '2026-11-01' },
  'articles/mysql-client-recommendations': {
    publishedDate: '2026-10-29',
    updatedDate: '2026-11-02',
  },

  'features/shift-search': { publishedDate: '2026-10-27', updatedDate: '2026-10-31' },
  'features/production-readonly': { publishedDate: '2026-10-27', updatedDate: '2026-11-01' },
  'features/connections': { publishedDate: '2026-10-28', updatedDate: '2026-10-31' },
  'features/sql-console': { publishedDate: '2026-10-28', updatedDate: '2026-11-01' },
  'features/results-grid': { publishedDate: '2026-10-29', updatedDate: '2026-11-01' },
  'features/starred-databases': { publishedDate: '2026-10-29', updatedDate: '2026-11-02' },
  'features/import-export': { publishedDate: '2026-10-30', updatedDate: '2026-11-02' },
  'features/themes-and-shortcuts': { publishedDate: '2026-10-30', updatedDate: '2026-11-02' },

  'alternatives/navicat': { publishedDate: '2026-10-27', updatedDate: '2026-11-02' },
  'alternatives/dbeaver': { publishedDate: '2026-10-28', updatedDate: '2026-11-01' },
  'alternatives/tableplus': { publishedDate: '2026-10-28', updatedDate: '2026-11-02' },
  'alternatives/mysql-workbench': { publishedDate: '2026-10-29', updatedDate: '2026-10-31' },
  'alternatives/datagrip': { publishedDate: '2026-10-30', updatedDate: '2026-11-01' },
  'alternatives/beekeeper-studio': { publishedDate: '2026-10-31', updatedDate: '2026-11-02' },
  'alternatives/heidi-sql': { publishedDate: '2026-10-31', updatedDate: '2026-11-02' },
};

export const CLIP_PAGE_DATES: Record<string, PageDates> = {
  'articles/clipboard-manager-mac': { publishedDate: '2026-10-27', updatedDate: '2026-11-01' },
  'articles/clipboard-manager-windows': { publishedDate: '2026-10-28', updatedDate: '2026-11-01' },
  'articles/clipboard-beyond-system': { publishedDate: '2026-10-29', updatedDate: '2026-11-02' },
};

/** Resolve dates for a registry key; never invent "today" as datePublished. */
export function resolvePageDates(
  key: string,
  table: Record<string, PageDates>,
): PageDates | undefined {
  return table[key];
}
