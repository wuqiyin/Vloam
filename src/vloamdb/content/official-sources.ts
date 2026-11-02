import type { ContentRelatedLink } from '../../shared/content/types';
import type { Locale } from '../i18n/config';
import { localePath } from '../i18n/ui';

import { SITE_DATE_MODIFIED } from '../../shared/site-dates';

/** Sitewide freshness stamp (homepage / org). Per-page dates live in page-dates.ts. */
export const CONTENT_UPDATED = SITE_DATE_MODIFIED;

/** Real community / editorial outbound links (guides) — helps DR and citation context. */
export const COMMUNITY_SOURCES: ContentRelatedLink[] = [
  {
    href: 'https://www.reddit.com/r/mysql/',
    label: 'Reddit — r/mysql',
  },
  {
    href: 'https://stackoverflow.com/questions/tagged/mysql',
    label: 'Stack Overflow — MySQL tag',
  },
  {
    href: 'https://www.v2ex.com/go/mysql',
    label: 'V2EX — MySQL node',
  },
  {
    href: 'https://medium.com/tag/mysql',
    label: 'Medium — MySQL tag',
  },
  {
    href: 'https://dev.to/t/mysql',
    label: 'DEV Community — MySQL',
  },
  {
    href: 'https://www.zhihu.com/topic/19559430',
    label: '知乎 — MySQL 话题',
  },
  {
    href: 'https://dba.stackexchange.com/questions/tagged/mysql',
    label: 'Database Administrators — MySQL',
  },
  {
    href: 'https://news.ycombinator.com/item?id=39829421',
    label: 'Hacker News — MySQL tooling discussion',
  },
  {
    href: 'https://dev.mysql.com/doc/refman/8.4/en/',
    label: 'MySQL 8.4 Reference Manual',
  },
];

const COMPETITOR_OFFICIAL: Record<string, { href: string; en: string }> = {
  navicat: {
    href: 'https://www.navicat.com/en/products/navicat-for-mysql',
    en: 'Navicat for MySQL — official product page',
  },
  tableplus: {
    href: 'https://tableplus.com/',
    en: 'TablePlus — official product page',
  },
  dbeaver: {
    href: 'https://dbeaver.io/',
    en: 'DBeaver — official product page',
  },
  'beekeeper-studio': {
    href: 'https://www.beekeeperstudio.io/',
    en: 'Beekeeper Studio — official product page',
  },
  datagrip: {
    href: 'https://www.jetbrains.com/datagrip/',
    en: 'DataGrip — official product page',
  },
  'mysql-workbench': {
    href: 'https://dev.mysql.com/downloads/workbench/',
    en: 'MySQL Workbench — official download page',
  },
  'heidi-sql': {
    href: 'https://www.heidisql.com/',
    en: 'HeidiSQL — official product page',
  },
};

const MYSQL_DOCS: ContentRelatedLink = {
  href: 'https://dev.mysql.com/doc/',
  label: 'MySQL Reference Manual — official docs',
};

const AUTHORS: Record<Locale, string> = {
  en: 'VloamDb team',
  zh: 'VloamDb 产品团队',
  es: 'Equipo VloamDb',
  fr: 'Équipe VloamDb',
  de: 'VloamDb-Team',
  pt: 'Equipa VloamDb',
  it: 'Team VloamDb',
  nl: 'VloamDb-team',
  pl: 'Zespół VloamDb',
  ro: 'Echipa VloamDb',
};

export function authorForLocale(lang: Locale): { author: string; authorHref: string } {
  return { author: AUTHORS[lang], authorHref: localePath(lang, 'about/') };
}

export function sourcesForPage(key: string, lang: Locale): ContentRelatedLink[] {
  const home: ContentRelatedLink = {
    href: `https://vloam.com${localePath(lang)}`,
    label: 'VloamDb — official product page',
  };
  const pricing: ContentRelatedLink = {
    href: `https://vloam.com${localePath(lang, 'pricing.md')}`,
    label: 'VloamDb — pricing (machine-readable)',
  };

  if (key.startsWith('alternatives/')) {
    const slug = key.slice('alternatives/'.length);
    const competitor = COMPETITOR_OFFICIAL[slug];
    const out: ContentRelatedLink[] = [];
    if (competitor) out.push({ href: competitor.href, label: competitor.en });
    out.push(MYSQL_DOCS, home, pricing);
    return out;
  }

  if (key.startsWith('articles/')) {
    return [MYSQL_DOCS, home, pricing, ...COMMUNITY_SOURCES];
  }

  if (key.startsWith('features/')) {
    return [MYSQL_DOCS, home, pricing];
  }

  return [home, pricing];
}
