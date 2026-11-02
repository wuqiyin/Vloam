import type { ContentPageData } from '../../shared/content/types';

type L = { en: ContentPageData; zh: ContentPageData };

export const mysqlClientMacGuide: L = {
  en: {
    category: 'articles',
    slug: 'mysql-client-mac',
    order: 20,
    title: 'MySQL Client for Mac 2026: Fast Download Checklist | VloamDb',
    description:
      'Choose a fast MySQL client for Mac: Apple Silicon, SSH, read-only production, keyboard search. Download VloamDb for a 15-day trial on macOS, then one-time unlock.',
    kicker: 'GUIDE',
    h1: 'MySQL client for Mac: what to check before you download',
    lead: 'You need speed, safety on production, and keys that match your IDE—not every feature in the catalog. Use this checklist, then download a trial and run your real morning loop.',
    publishedDate: '2026-10-27',
    updatedDate: '2026-11-01',
    author: 'VloamDb product team',
    authorHref: '/about/',
    readingMinutes: 5,
    sections: [
      {
        heading: 'Start from your daily workflow',
        body: 'List what you do every day: connect, inspect schema, run SELECT/UPDATE, export rows. Ignore features you touch once a quarter.',
        bullets: [
          'Do you only use MySQL? A single-engine client is often faster',
          'Do you jump between many tables? Palette search beats tree clicking',
          'Do you touch production? Read-only + color tags are non-negotiable',
        ],
      },
      {
        heading: 'Mac-specific checks',
        body: 'Prefer native or well-packaged apps with Apple Silicon builds, reasonable memory use, and shortcuts that do not fight macOS.',
        bullets: [
          'Apple Silicon (arm64) build when available',
          'Cold start that does not freeze your first coffee',
          'Shortcuts that feel like IntelliJ / VS Code, not a foreign IDE',
        ],
      },
      {
        heading: 'Suites vs focused clients',
        body: 'Navicat-style suites and universal JDBC tools win when you admin many engines. If MySQL is the only tab you open all week, a focused client usually wins on startup time and mental load.',
      },
      {
        heading: 'How to trial in one hour',
        body: 'Download a macOS build, connect to staging (not production), and recreate one named connection. Open a database you use daily, search for a table by name, run a SELECT, and filter the grid. If that loop feels shorter than your current tool, keep going for a few days.',
      },
      {
        heading: 'Try VloamDb before you commit',
        body: 'VloamDb is a MySQL-only desktop client for macOS and Windows: Double-Shift table search, starred databases / groups, production color tags with optional read-only, and local-first data. Sign in for a 15-day full trial, then unlock once for $4.99 if it fits—not an auto-renewing seat subscription.',
      },
    ],
    sources: [
      { href: 'https://dev.mysql.com/doc/', label: 'MySQL Reference Manual — official docs' },
      { href: 'https://dev.mysql.com/downloads/workbench/', label: 'MySQL Workbench — official download' },
      { href: 'https://tableplus.com/', label: 'TablePlus — official product page' },
      { href: 'https://stackoverflow.com/questions/tagged/mysql+macos', label: 'Stack Overflow — MySQL on macOS' },
      { href: 'https://www.reddit.com/r/mysql/', label: 'Reddit — r/mysql' },
      { href: 'https://medium.com/tag/mysql', label: 'Medium — MySQL tag' },
    ],
    faq: [
      {
        q: 'Where do I download VloamDb for Mac?',
        a: 'Use the Download for macOS button on this page (or the home page). Install the .dmg, sign in, and the 15-day trial starts inside the app.',
      },
      {
        q: 'Does it run on Apple Silicon?',
        a: 'Yes—use the current macOS build from the site. Prefer staging for your first connections.',
      },
      {
        q: 'Is it free?',
        a: 'Sign in for a 15-day full-app trial. Long-term use is a one-time unlock, not a monthly seat fee.',
      },
    ],
    related: [
      { href: '/db/mysql-client/', label: 'MySQL client hub & downloads' },
      { href: '/db/articles/mysql-client-recommendations/', label: 'Best MySQL clients compared' },
      { href: '/db/alternatives/navicat/', label: 'Navicat alternative' },
      { href: '/db/changelog/', label: 'Release notes' },
    ],
  },
  zh: {
    category: 'articles',
    slug: 'mysql-client-mac',
    order: 20,
    title: '2026 Mac MySQL 客户端怎么选（含下载试用）| VloamDb',
    description:
      'Mac MySQL 客户端怎么选：Apple Silicon、SSH、生产只读、键盘搜表。下载 VloamDb macOS 版，登录试用 15 天，再一次性解锁。',
    kicker: '选型指南',
    h1: 'Mac MySQL 客户端：下载前先看这几条',
    lead: '要快、生产要安全、快捷键要顺——不必为目录里用不到的功能买单。按清单筛完，再下载试用跑一遍真实早间流程。',
    publishedDate: '2026-10-27',
    updatedDate: '2026-11-01',
    author: 'VloamDb 产品团队',
    authorHref: '/zh/about/',
    readingMinutes: 5,
    sections: [
      {
        heading: '从每天做的事倒推',
        body: '连库、看表结构、跑 SQL、导数据——这才是选型标准。',
        bullets: [
          '只用 MySQL？单引擎客户端往往更轻',
          '常换表？搜表面板比点树快',
          '碰生产？只读和颜色标记必须有',
        ],
      },
      {
        heading: 'Mac 上额外看什么',
        body: '优先原生体验、Apple Silicon 包、内存占用合理、快捷键不跟系统打架。',
        bullets: ['有 arm64 / Apple Silicon 包更好', '冷启动别拖到喝完半杯咖啡', '快捷键最好贴近 IDEA / VS Code'],
      },
      {
        heading: '套件 vs 专注客户端',
        body: 'Navicat 类套件和通用 JDBC 工具适合管多引擎。若一整周只开 MySQL，专注客户端通常在启动速度和心智负担上更划算。',
      },
      {
        heading: '一小时试用流程',
        body: '下载 macOS 安装包，连 Staging（先别碰生产），重建一条命名连接。打开每天用的库，按表名搜索、跑 SELECT、筛结果。若这条链路比现在的工具短，再连用几天做决定。',
      },
      {
        heading: '先试用 VloamDb 再决定',
        body: 'VloamDb 是面向 macOS / Windows 的 MySQL 专用桌面客户端：双击 Shift 搜表、收藏库 / 分组、生产颜色标记与可选只读、数据默认本地。登录后全功能试用 15 天；合适再一次性 $4.99 解锁——不是按席位自动续费。',
      },
    ],
    sources: [
      { href: 'https://dev.mysql.com/doc/', label: 'MySQL 官方文档' },
      { href: 'https://dev.mysql.com/downloads/workbench/', label: 'MySQL Workbench 官方下载' },
      { href: 'https://tableplus.com/', label: 'TablePlus 官方产品页' },
      { href: 'https://stackoverflow.com/questions/tagged/mysql+macos', label: 'Stack Overflow — MySQL on macOS' },
      { href: 'https://www.reddit.com/r/mysql/', label: 'Reddit — r/mysql' },
      { href: 'https://www.zhihu.com/topic/19559430', label: '知乎 — MySQL 话题' },
    ],
    faq: [
      {
        q: 'Mac 版从哪下载？',
        a: '点本页「下载 macOS 版」（或首页按钮）安装 .dmg，登录后在应用内开始 15 天试用。',
      },
      {
        q: '支持 Apple Silicon 吗？',
        a: '支持，请用官网当前 macOS 安装包。第一次建议连 Staging。',
      },
      {
        q: '免费吗？',
        a: '登录后全功能试用 15 天。长期使用为一次性解锁，不是按月席位费。',
      },
    ],
    related: [
      { href: '/zh/db/mysql-client/', label: 'MySQL 客户端选型与下载' },
      { href: '/zh/db/articles/mysql-client-recommendations/', label: '6 款 MySQL 客户端对比' },
      { href: '/zh/db/alternatives/navicat/', label: 'Navicat 替代' },
      { href: '/zh/db/changelog/', label: '更新日志' },
    ],
  },
};
