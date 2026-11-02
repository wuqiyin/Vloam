/**
 * Per-page publish / update dates for SEO pages.
 * Keep published dates staggered (not one mass-publish day) and
 * updatedDate >= publishedDate. Bump updatedDate when refreshing a page.
 */
export type PageDates = { publishedDate: string; updatedDate: string };

export const DB_PAGE_DATES: Record<string, PageDates> = {
  'articles/mysql-client-mac': { publishedDate: '2026-08-18', updatedDate: '2026-10-22' },
  'articles/mysql-client-windows': { publishedDate: '2026-08-27', updatedDate: '2026-10-29' },
  'articles/mysql-client-recommendations': {
    publishedDate: '2026-09-04',
    updatedDate: '2026-10-16',
  },

  'features/shift-search': { publishedDate: '2026-08-11', updatedDate: '2026-10-18' },
  'features/production-readonly': { publishedDate: '2026-08-13', updatedDate: '2026-10-19' },
  'features/connections': { publishedDate: '2026-08-15', updatedDate: '2026-10-21' },
  'features/sql-console': { publishedDate: '2026-08-19', updatedDate: '2026-10-23' },
  'features/results-grid': { publishedDate: '2026-08-21', updatedDate: '2026-10-24' },
  'features/starred-databases': { publishedDate: '2026-08-25', updatedDate: '2026-10-25' },
  'features/import-export': { publishedDate: '2026-08-28', updatedDate: '2026-10-27' },
  'features/themes-and-shortcuts': { publishedDate: '2026-09-02', updatedDate: '2026-10-30' },

  'alternatives/navicat': { publishedDate: '2026-08-12', updatedDate: '2026-10-28' },
  'alternatives/dbeaver': { publishedDate: '2026-08-14', updatedDate: '2026-10-26' },
  'alternatives/tableplus': { publishedDate: '2026-08-16', updatedDate: '2026-10-20' },
  'alternatives/mysql-workbench': { publishedDate: '2026-08-20', updatedDate: '2026-10-17' },
  'alternatives/datagrip': { publishedDate: '2026-08-22', updatedDate: '2026-10-14' },
  'alternatives/beekeeper-studio': { publishedDate: '2026-08-29', updatedDate: '2026-10-13' },
  'alternatives/heidi-sql': { publishedDate: '2026-09-05', updatedDate: '2026-10-31' },
};

export const CLIP_PAGE_DATES: Record<string, PageDates> = {
  'articles/clipboard-manager-mac': { publishedDate: '2026-08-17', updatedDate: '2026-10-08' },
  'articles/clipboard-manager-windows': { publishedDate: '2026-08-23', updatedDate: '2026-10-12' },
  'articles/clipboard-beyond-system': { publishedDate: '2026-09-01', updatedDate: '2026-10-09' },
};

/** Resolve dates for a registry key; never invent "today" as datePublished. */
export function resolvePageDates(
  key: string,
  table: Record<string, PageDates>,
): PageDates | undefined {
  return table[key];
}
