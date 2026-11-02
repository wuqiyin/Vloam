import type { ContentPageData } from '../../shared/content/types';
import type { LocalizedPage } from '../../shared/content/localized';
import type { Locale } from '../i18n/config';
import { mysqlClientMacGuide } from './seo-pages-extra';
import { mysqlClientRecommendationsGuide } from './seo-pages-guides';
import { beekeeperPage, dbeaverPage, mysqlWindowsGuide, tableplusPage } from './seo-pages-discovery';
import { datagripPage, dbPeerLinks, heidiSqlPage, mysqlWorkbenchPage } from './seo-pages-competitors-db';
import {
  connectionsPage,
  importExportPage,
  productionReadonlyPage,
  resultsGridPage,
  shiftSearchPage,
  sqlConsolePage,
  starredDatabasesPage,
  themesAndShortcutsPage,
} from './seo-pages-features';
import { dePages } from './i18n/de-pages';
import { esPages } from './i18n/es-pages';
import { frPages } from './i18n/fr-pages';
import { itPages } from './i18n/it-pages';
import { nlPages } from './i18n/nl-pages';
import { plPages } from './i18n/pl-pages';
import { ptPages } from './i18n/pt-pages';
import { roPages } from './i18n/ro-pages';
import { authorForLocale, sourcesForPage } from './official-sources';
import { enrichSeoPage } from '../../shared/content/enrich-seo-page';
import { DB_PAGE_DATES, resolvePageDates } from '../../shared/content/page-dates';

type EnZh = { en: ContentPageData; zh: ContentPageData };

const EU_PACKS: Partial<Record<Exclude<Locale, 'en' | 'zh'>, Record<string, ContentPageData>>> = {
  es: esPages,
  fr: frPages,
  de: dePages,
  pt: ptPages,
  it: itPages,
  nl: nlPages,
  pl: plPages,
  ro: roPages,
};

function enrichPage(page: ContentPageData, key: string, lang: Locale): ContentPageData {
  const { author, authorHref } = authorForLocale(lang);
  const sources =
    page.sources && page.sources.length > 0 ? page.sources : sourcesForPage(key, lang);
  const dates = resolvePageDates(key, DB_PAGE_DATES);
  return enrichSeoPage(
    {
      ...page,
      author: page.author ?? author,
      authorHref: page.authorHref ?? authorHref,
      publishedDate: dates?.publishedDate ?? page.publishedDate,
      updatedDate: dates?.updatedDate ?? page.updatedDate ?? dates?.publishedDate,
      sources,
    },
    key,
    lang,
  );
}

function assemble(key: string, base: EnZh): LocalizedPage {
  const out: LocalizedPage = {
    en: enrichPage(base.en, key, 'en'),
    zh: enrichPage(base.zh, key, 'zh'),
  };
  for (const [loc, pack] of Object.entries(EU_PACKS)) {
    const page = pack?.[key];
    if (page) {
      (out as Record<string, ContentPageData>)[loc] = enrichPage(page, key, loc as Locale);
    }
  }
  return out;
}

const navicatPage: EnZh = {
    en: {
      category: 'alternatives',
      slug: 'navicat',
      title: 'Navicat Alternative — Lightweight MySQL Client for Mac & Windows',
      description:
        'Looking for a Navicat alternative for MySQL? Download VloamDb for macOS or Windows: IDEA-style Double-Shift search, production read-only, local-first data. 15-day trial, then one-time unlock.',
      kicker: 'NAVICAT ALTERNATIVE',
      h1: 'Navicat alternative for MySQL-only developers',
      lead: 'If your day is connect → find table → run SQL, you do not need a multi-database suite. Download VloamDb on Mac or Windows, run a 15-day full trial on your own staging MySQL, then unlock once if it sticks.',
      tags: ['mysql-client', 'navicat', 'alternative'],
      quickAnswer:
        'VloamDb is a lightweight Navicat alternative for developers who only need MySQL: Double-Shift table search, production read-only, local-first data, and a one-time unlock after a 15-day trial.',
      keyPoints: [
        'MySQL-only instead of a multi-database suite',
        'IDEA-style Double-Shift table search',
        'Production color tags + optional read-only',
        '15-day trial, then one-time unlock—not a seat subscription',
      ],
      sections: [
        {
          heading: 'When Navicat feels like overkill',
          body: 'Teams often pay for multi-database features they never open. Solo developers and small squads usually need reliable MySQL access, safe production connections, and a fast grid—not another enterprise bundle.',
          bullets: [
            'Subscription or license cost adds up per seat',
            'Long startup and dense UI slow simple tasks',
            'Many features target DBAs, not daily app development',
          ],
        },
        {
          heading: 'What VloamDb optimizes instead',
          body: 'VloamDb does one engine well. Star databases you open every morning, double-Shift to jump to a table, and keep SQL history and results under one roof.',
          bullets: [
            'MySQL-only — less surface area, quicker feel',
            'JetBrains-style shortcuts — Shift×2 search, familiar run keys',
            'Read-only mode and color tags for production',
            'Data stays on your machine by default',
          ],
        },
        {
          heading: 'How to evaluate in under an hour',
          body: 'Download the macOS or Windows build from this site, sign in to start the 15-day trial, and recreate one staging connection. Run your real morning loop: open a starred database, Double-Shift to a table, run a SELECT, filter the grid. Keep Navicat until you are sure—VloamDb is not trying to own every engine.',
        },
        {
          heading: 'Who this is for',
          body: 'Backend developers, indie hackers, and ops folks who live in MySQL but do not want a heavyweight client running all day.',
        },
      ],
      switchTriggers: [
        'You only touch MySQL but pay for a multi-database suite',
        'Startup time and menu depth slow down simple SELECT work',
        'You want keyboard search and read-only prod without DBA clutter',
      ],
      comparisonHeading: 'Navicat vs VloamDb for daily MySQL work',
      comparison: [
        { label: 'Scope', them: 'Many database engines', us: 'MySQL only' },
        { label: 'Daily focus', them: 'Broad admin toolkit', us: 'Connect, browse, SQL' },
        { label: 'Pricing', them: 'Subscription / license tiers', us: 'Trial, then one-time unlock' },
        { label: 'Privacy', them: 'Varies by setup', us: 'Local-first by default' },
      ],
      comparisonThemLabel: 'Navicat',
      comparisonUsLabel: 'VloamDb',
      verdict:
        'If MySQL is your daily driver, download VloamDb and test the connect → search → SQL loop on staging first—trial, then one-time unlock—instead of another seat subscription.',
      peerLinks: dbPeerLinks('en', 'navicat'),
      faq: [
        {
          q: 'Is VloamDb a full Navicat replacement?',
          a: 'For daily MySQL work—yes for many developers. If you need Oracle, SQL Server, or advanced DBA tooling, keep a specialist tool alongside VloamDb.',
        },
        {
          q: 'How do I download and try it?',
          a: 'Use the macOS (.dmg) or Windows (.exe) buttons on this page. Sign in for a 15-day full-app trial. Unlock is a one-time $4.99 purchase bound to your checkout email—not an auto-renewing subscription.',
        },
        {
          q: 'Does it support SSH tunnels?',
          a: 'Yes. Named connections can use SSH where your environment requires it.',
        },
        {
          q: 'Can I migrate connection settings from Navicat?',
          a: 'Re-create named connections in VloamDb—credentials stay local. Most teams switch in under an hour for a staging database trial.',
        },
      ],
      related: [
        { href: '/db/mysql-client/', label: 'MySQL client hub & downloads' },
        { href: '/db/features/shift-search/', label: 'Double-Shift table search' },
        { href: '/db/features/production-readonly/', label: 'Production read-only mode' },
        { href: '/db/articles/mysql-client-mac/', label: 'How to pick a MySQL client on Mac' },
      ],
    },
    zh: {
      category: 'alternatives',
      slug: 'navicat',
      title: 'Navicat 替代 — Mac/Windows MySQL 客户端 | VloamDb',
      description:
        '在找 Navicat 替代做 MySQL？下载 VloamDb（macOS / Windows）：双击 Shift 搜表、生产只读、本地优先。登录后 15 天全功能试用，再一次性解锁。',
      kicker: 'NAVICAT 替代',
      h1: 'Navicat 替代：只做 MySQL 的轻量客户端',
      lead: '若每天就是连库 → 找表 → 写 SQL，不必背全能套件。先下载 Mac / Windows 安装包，用自己的 Staging 库试用 15 天；合适再一次性解锁。',
      tags: ['mysql-client', 'navicat', 'alternative'],
      quickAnswer:
        'VloamDb 是面向日常只用 MySQL 的开发者的轻量 Navicat 替代：双击 Shift 搜表、生产只读、本地优先；登录试用 15 天后可一次性解锁。',
      keyPoints: [
        '只做 MySQL，不做多数据库套件',
        'IDEA 风格双击 Shift 搜表',
        '生产颜色标记 + 可选只读',
        '试用后一次性解锁，不是席位订阅',
      ],
      sections: [
        {
          heading: '什么时候 Navicat 显得过剩',
          body: '很多团队为「多数据库」能力付费，但日常只开 MySQL。独立开发者和小团队更需要：稳定连接、生产环境安全、流畅结果集。',
          bullets: [
            '订阅或授权按人头累积成本',
            '启动慢、界面密，简单任务也拖时间',
            '大量功能面向 DBA，不是日常写业务代码',
          ],
        },
        {
          heading: 'VloamDb 专注什么',
          body: '只做 MySQL。收藏常用库、双击 Shift 搜表、SQL 与结果在同一工作流里完成。',
          bullets: [
            '只做 MySQL — 更轻、更稳',
            'JetBrains 风格快捷键 — 双击 Shift 搜表',
            '生产库只读 + 颜色标记',
            '数据默认留在本机',
          ],
        },
        {
          heading: '一小时内怎么试用',
          body: '在本页下载 macOS 或 Windows 安装包，登录开启 15 天试用，重建一条 Staging 连接。按真实早间流程走一遍：打开收藏库、双击 Shift 找表、跑 SELECT、筛结果。没想清楚前可以继续留着 Navicat——VloamDb 不打算包办所有引擎。',
        },
        {
          heading: '适合谁',
          body: '后端开发、独立开发者、运维——每天查 MySQL，但不想全天开着重型客户端。',
        },
      ],
      switchTriggers: [
        '日常只用 MySQL，却为多数据库套件付费',
        '启动慢、菜单深，跑简单 SELECT 也拖时间',
        '想要键盘搜表和生产只读，不需要 DBA 全家桶',
      ],
      comparisonHeading: 'Navicat 与 VloamDb 日常 MySQL 对比',
      comparison: [
        { label: '范围', them: '多种数据库', us: '仅 MySQL' },
        { label: '日常场景', them: '全能管理套件', us: '连接、浏览、SQL' },
        { label: '付费', them: '订阅 / 分级授权', us: '试用 + 一次性解锁' },
        { label: '隐私', them: '视部署而定', us: '默认本地优先' },
      ],
      comparisonThemLabel: 'Navicat',
      comparisonUsLabel: 'VloamDb',
      verdict:
        '若 MySQL 是你的主战场，先下载试用连库 → 搜表 → SQL 这条路径——试用后再一次性解锁，不必再为席位订阅买单。',
      peerLinks: dbPeerLinks('zh', 'navicat'),
      faq: [
        {
          q: '能完全替代 Navicat 吗？',
          a: '对日常 MySQL 工作，很多开发者足够。若你需要 Oracle、SQL Server 或重型 DBA 工具，可与其他专用工具并用。',
        },
        {
          q: '怎么下载试用？',
          a: '点本页的 macOS（.dmg）或 Windows（.exe）按钮。登录后全功能试用 15 天；解锁是一次性 $4.99，绑定结账邮箱，不是自动续费订阅。',
        },
        {
          q: '支持 SSH 隧道吗？',
          a: '支持。连接可按环境配置 SSH。',
        },
        {
          q: '可以从 Navicat 迁连接配置吗？',
          a: '在 VloamDb 里重建命名连接即可，凭据仍留本机。多数团队用 Staging 库试用，一小时内能完成切换评估。',
        },
      ],
      related: [
        { href: '/zh/db/mysql-client/', label: 'MySQL 客户端选型与下载' },
        { href: '/zh/db/features/shift-search/', label: '双击 Shift 搜表' },
        { href: '/zh/db/features/production-readonly/', label: '生产库只读模式' },
        { href: '/zh/db/articles/mysql-client-mac/', label: 'Mac 上怎么选 MySQL 客户端' },
      ],
    },
};

export const DB_SEO_PAGES: Record<string, LocalizedPage> = {
  'alternatives/navicat': assemble('alternatives/navicat', navicatPage),
  'features/shift-search': assemble('features/shift-search', shiftSearchPage),
  'features/production-readonly': assemble('features/production-readonly', productionReadonlyPage),
  'features/connections': assemble('features/connections', connectionsPage),
  'features/starred-databases': assemble('features/starred-databases', starredDatabasesPage),
  'features/sql-console': assemble('features/sql-console', sqlConsolePage),
  'features/results-grid': assemble('features/results-grid', resultsGridPage),
  'features/import-export': assemble('features/import-export', importExportPage),
  'features/themes-and-shortcuts': assemble('features/themes-and-shortcuts', themesAndShortcutsPage),
  'articles/mysql-client-mac': assemble('articles/mysql-client-mac', mysqlClientMacGuide),
  'alternatives/tableplus': assemble('alternatives/tableplus', tableplusPage),
  'alternatives/beekeeper-studio': assemble('alternatives/beekeeper-studio', beekeeperPage),
  'alternatives/dbeaver': assemble('alternatives/dbeaver', dbeaverPage),
  'alternatives/datagrip': assemble('alternatives/datagrip', datagripPage),
  'alternatives/mysql-workbench': assemble('alternatives/mysql-workbench', mysqlWorkbenchPage),
  'alternatives/heidi-sql': assemble('alternatives/heidi-sql', heidiSqlPage),
  'articles/mysql-client-windows': assemble('articles/mysql-client-windows', mysqlWindowsGuide),
  'articles/mysql-client-recommendations': assemble(
    'articles/mysql-client-recommendations',
    mysqlClientRecommendationsGuide,
  ),
};

export function getDbPage(key: string, lang: Locale): ContentPageData | undefined {
  const page = DB_SEO_PAGES[key];
  if (!page) return undefined;
  return page[lang] ?? page.en;
}

export function dbPageKeys(): string[] {
  return Object.keys(DB_SEO_PAGES);
}
