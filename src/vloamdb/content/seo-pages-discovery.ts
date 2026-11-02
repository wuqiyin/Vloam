import type { ContentPageData } from '../../shared/content/types';
import { dbPeerLinks } from './seo-pages-competitors-db';

type L = { en: ContentPageData; zh: ContentPageData };

export const tableplusPage: L = {
  en: {
    category: 'alternatives',
    slug: 'tableplus',
    title: 'TablePlus Alternative — Lightweight MySQL Client | VloamDb',
    description:
      'Looking for a TablePlus alternative on Mac or Windows? VloamDb is a focused MySQL desktop client with double-Shift table search, read-only prod mode, and a one-time unlock.',
    kicker: 'TABLEPLUS ALTERNATIVE',
    h1: 'TablePlus feels heavy? Try a MySQL-only desktop client.',
    lead: 'A TablePlus alternative fits when you mostly connect to MySQL, browse tables, and run SQL—a single-engine client can be faster to open and easier to pay for once.',
    sections: [
      {
        heading: 'When TablePlus is more than you need',
        body: 'TablePlus supports many databases and packs a lot of UI. That is great for polyglot teams—but solo devs and MySQL-only squads often pay for breadth they never open.',
        bullets: [
          'License or subscription per seat adds up',
          'Large UI surface for simple daily SELECT/UPDATE work',
          'Many power features target multi-DB admins',
        ],
      },
      {
        heading: 'What VloamDb optimizes',
        body: 'MySQL only. Starred databases, JetBrains-style double-Shift search, SQL console, and read-only production connections—local-first by default.',
        bullets: [
          'Double-Shift palette to jump to any table',
          'Color tags + read-only for production',
          'Trial, then one-time unlock—not another subscription',
        ],
      },
      {
        heading: 'Who should try the switch',
        body: 'Backend developers and small teams where MySQL is 90%+ of database work. Keep TablePlus alongside if you still need Postgres or Redis weekly.',
      },
    ],
    switchTriggers: [
      'You open TablePlus mostly for MySQL connections',
      'Table search still means clicking through the sidebar tree',
      'You want a native Mac/Windows app with a simpler pay-once model',
    ],
    comparisonHeading: 'TablePlus vs VloamDb for MySQL',
    comparison: [
      { label: 'Database scope', them: 'Many engines', us: 'MySQL only' },
      { label: 'Table find', them: 'Tree + search', us: 'Double-Shift palette' },
      { label: 'Production safety', them: 'Varies', us: 'Read-only + color tags' },
      { label: 'Pricing', them: 'License / subscription', us: 'Trial + one-time unlock' },
    ],
    comparisonThemLabel: 'TablePlus',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'TablePlus shines when you juggle engines. VloamDb wins when MySQL is the job—lighter daily loop, keyboard search, and no recurring seat fee.',
    faq: [
      {
        q: 'Does VloamDb support PostgreSQL like TablePlus?',
        a: 'No—VloamDb is MySQL-only by design. Keep TablePlus or another tool alongside if you need multiple engines.',
      },
      {
        q: 'Can I use SSH tunnels?',
        a: 'Yes. Named connections support SSH where your environment requires it.',
      },
      {
        q: 'Is there a trial?',
        a: 'Yes—download for macOS or Windows, run your real workflow on staging, then unlock once if it fits.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'tableplus'),
    related: [
      { href: '/db/alternatives/navicat/', label: 'Navicat alternative' },
      { href: '/db/articles/mysql-client-mac/', label: 'MySQL client for Mac' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'tableplus',
    title: 'TablePlus 替代 — Mac/Windows MySQL 客户端 | VloamDb',
    description:
      '在找 TablePlus 替代？VloamDb 专注 MySQL 桌面客户端：双击 Shift 搜表、生产只读、一次性解锁。支持 macOS / Windows 试用下载。',
    kicker: 'TABLEPLUS 替代',
    h1: 'TablePlus 太重？试试只做 MySQL 的客户端。',
    lead: 'TablePlus 替代方案适合日常只做 MySQL：连库、看表、写 SQL，单引擎客户端往往更快、更省。',
    sections: [
      {
        heading: '什么时候 TablePlus 显得过剩',
        body: 'TablePlus 支持多种数据库、功能面很广。多数据库团队很合适；但只做 MySQL 的开发者常为多出来的能力买单。',
        bullets: ['按授权/订阅累积成本', '简单任务也要在大界面里找入口', '很多能力面向多库 DBA'],
      },
      {
        heading: 'VloamDb 专注什么',
        body: '只做 MySQL：收藏库、双击 Shift 搜表、SQL 控制台、生产只读——默认本地优先。',
        bullets: ['双击 Shift 搜表直达', '生产库只读 + 颜色标记', '试用 + 一次性解锁'],
      },
      {
        heading: '谁适合切换',
        body: 'MySQL 占九成以上工作的后端与小团队。若仍常连 Postgres，可与其他工具并用。',
      },
    ],
    switchTriggers: [
      '打开 TablePlus 基本只为 MySQL 连接',
      '找表仍要在侧边栏树里点来点去',
      '想要更简单的「试用 + 一次性解锁」付费方式',
    ],
    comparisonHeading: 'TablePlus 与 VloamDb MySQL 对比',
    comparison: [
      { label: '数据库范围', them: '多种引擎', us: '仅 MySQL' },
      { label: '找表方式', them: '树 + 搜索', us: '双击 Shift 面板' },
      { label: '生产安全', them: '视配置而定', us: '只读 + 颜色标记' },
      { label: '付费', them: '授权 / 订阅', us: '试用 + 一次性解锁' },
    ],
    comparisonThemLabel: 'TablePlus',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'TablePlus 适合多引擎切换；若 MySQL 是主战场，VloamDb 用更轻的日常流程和键盘搜表换更快的上手体验。',
    faq: [
      {
        q: '能像 TablePlus 一样连 PostgreSQL 吗？',
        a: '不能，VloamDb 刻意只做 MySQL。需要多引擎时可与其他工具并用。',
      },
      { q: '支持 SSH 吗？', a: '支持，连接可按环境配置 SSH 隧道。' },
      { q: '可以先试用吗？', a: '可以，macOS / Windows 下载后用 Staging 跑一遍真实流程。' },
    ],
    peerLinks: dbPeerLinks('zh', 'tableplus'),
    related: [
      { href: '/zh/db/alternatives/navicat/', label: 'Navicat 替代' },
      { href: '/zh/db/articles/mysql-client-mac/', label: 'Mac MySQL 客户端' },
    ],
  },
};

export const beekeeperPage: L = {
  en: {
    category: 'alternatives',
    slug: 'beekeeper-studio',
    title: 'Beekeeper Studio Alternative for MySQL | VloamDb',
    description:
      'Compare Beekeeper Studio vs a MySQL-only client. VloamDb targets daily MySQL work with IDEA shortcuts, starred DBs, and local-first privacy on Mac and Windows.',
    kicker: 'BEEKEEPER ALTERNATIVE',
    h1: 'Beekeeper is great—when MySQL is 90% of your day',
    lead: 'Open-source Beekeeper covers many databases. VloamDb trades breadth for a tighter MySQL daily workflow and a simple one-time unlock.',
    sections: [
      {
        heading: 'Choose Beekeeper when',
        body: 'You need one free client for MySQL, Postgres, SQLite, and more—or you self-host and want open source.',
        bullets: [
          'Multi-database coverage in one tabbed UI',
          'Community edition is free to start',
          'Open-source audit trail matters to your team',
        ],
      },
      {
        heading: 'Choose VloamDb when',
        body: 'MySQL is the job. You want double-Shift table search, production read-only by default, and a native app tuned for that loop—not another tab in a multi-DB shell.',
        bullets: [
          'Keyboard-first search and SQL',
          'Starred databases for morning startup',
          'Trial, then one-time WeChat unlock (not subscription)',
        ],
      },
    ],
    switchTriggers: [
      'Beekeeper tabs multiply but you only query MySQL',
      'You want IDEA-style shortcuts instead of hunting menus',
      'Production read-only and color tags are daily requirements',
    ],
    comparisonHeading: 'Beekeeper Studio vs VloamDb',
    comparison: [
      { label: 'Scope', them: 'Open-source multi-DB', us: 'MySQL-only native app' },
      { label: 'Search tables', them: 'Sidebar + filters', us: 'Double-Shift palette' },
      { label: 'Pricing', them: 'Free tier + paid plans', us: 'Trial + one-time unlock' },
      { label: 'Privacy', them: 'Local by default', us: 'Local-first by default' },
    ],
    comparisonThemLabel: 'Beekeeper',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'Keep Beekeeper for polyglot work. Switch to VloamDb when MySQL is the only engine you open before lunch—and you want that loop optimized.',
    faq: [
      {
        q: 'Is VloamDb open source like Beekeeper?',
        a: 'No—it is a focused commercial desktop app with a generous trial and one-time unlock, not a community edition model.',
      },
      {
        q: 'Can I run both?',
        a: 'Yes. Many developers keep Beekeeper for Postgres/SQLite and VloamDb for daily MySQL.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'beekeeper-studio'),
    related: [
      { href: '/db/alternatives/tableplus/', label: 'TablePlus alternative' },
      { href: '/db/features/shift-search/', label: 'Double-Shift search' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'beekeeper-studio',
    title: 'Beekeeper 替代 — MySQL 客户端 Mac/Windows | VloamDb',
    description:
      '对比 Beekeeper 与 MySQL 专用客户端。VloamDb 专注日常 MySQL：IDEA 快捷键、收藏库、本地优先，支持 macOS / Windows 试用下载。',
    kicker: 'BEEKEEPER 替代',
    h1: 'Beekeeper 很好——若 MySQL 占你九成时间',
    lead: 'Beekeeper 开源、多数据库。VloamDb 用「只做 MySQL」换更顺的日活流程和一次性解锁。',
    sections: [
      {
        heading: '适合继续用 Beekeeper',
        body: '需要免费多库客户端（MySQL、Postgres、SQLite 等），或必须开源/自托管。',
        bullets: ['一个界面连多种数据库', '社区版可免费起步', '团队重视开源可审计'],
      },
      {
        heading: '适合试试 VloamDb',
        body: '日常就是 MySQL。想要双击 Shift 搜表、生产只读、为这条工作流调过的原生应用。',
        bullets: ['键盘优先搜表与 SQL', '收藏库快速开工', '试用 + 一次性解锁'],
      },
    ],
    switchTriggers: [
      'Beekeeper 标签页很多，但查询几乎全是 MySQL',
      '想要 IDEA 风格快捷键，而不是在菜单里找功能',
      '生产只读和颜色标记是每天刚需',
    ],
    comparisonHeading: 'Beekeeper 与 VloamDb 对比',
    comparison: [
      { label: '范围', them: '开源多数据库', us: 'MySQL 专用原生应用' },
      { label: '搜表', them: '侧栏 + 筛选', us: '双击 Shift 面板' },
      { label: '付费', them: '免费版 + 付费计划', us: '试用 + 一次性解锁' },
      { label: '隐私', them: '默认本地', us: '默认本地优先' },
    ],
    comparisonThemLabel: 'Beekeeper',
    comparisonUsLabel: 'VloamDb',
    verdict:
      '多库并用时留 Beekeeper；若午饭前只开 MySQL，VloamDb 把这条链路压到最短。',
    faq: [
      {
        q: 'VloamDb 像 Beekeeper 一样开源吗？',
        a: '不是——它是专注的商业桌面应用：登录后 15 天全功能试用，再一次性解锁。',
      },
      { q: '可以两个一起用吗？', a: '可以，很多人用 Beekeeper 连 Postgres，用 VloamDb 做日常 MySQL。' },
    ],
    peerLinks: dbPeerLinks('zh', 'beekeeper-studio'),
    related: [
      { href: '/zh/db/alternatives/tableplus/', label: 'TablePlus 替代' },
      { href: '/zh/db/features/shift-search/', label: '双击 Shift 搜表' },
    ],
  },
};

export const dbeaverPage: L = {
  en: {
    category: 'alternatives',
    slug: 'dbeaver',
    title: 'DBeaver Alternative — Focused MySQL Client | VloamDb',
    description:
      'DBeaver too heavy for daily MySQL? Download VloamDb for Mac or Windows: keyboard table search, read-only prod mode, 15-day trial, then one-time unlock.',
    kicker: 'DBEAVER ALTERNATIVE',
    h1: 'DBeaver powers everything—until you only need MySQL',
    lead: 'DBeaver is the Swiss Army knife. VloamDb is the scalpel: download for Mac or Windows, connect to MySQL, find a table, run SQL—without waiting on a universal JDBC shell.',
    sections: [
      {
        heading: 'When DBeaver feels slow for MySQL',
        body: 'Java weight, plugin sprawl, and DBA-oriented panels help when you admin ten engines—but slow down a simple SELECT on one MySQL staging DB.',
        bullets: [
          'Long cold start on older laptops',
          'Tree navigation dominates simple browse work',
          'Enterprise features you never click still load',
        ],
      },
      {
        heading: 'What VloamDb strips out',
        body: 'No plugin marketplace—just MySQL connections, starred databases, double-Shift table search, SQL console, and a fast grid.',
        bullets: [
          'Native Mac/Windows app—lighter feel',
          'IDEA-style shortcuts out of the box',
          'Read-only production connections built in',
        ],
      },
      {
        heading: 'Try the lighter path first',
        body: 'Download VloamDb, sign in for the 15-day trial, and point it at the same staging MySQL you use in DBeaver. If cold start and tree clicks were your pain, you will feel the difference in one morning. Keep DBeaver for polyglot or DBA days.',
      },
      {
        heading: 'Keep DBeaver when',
        body: 'You need ER diagrams across engines, team-wide DBA tooling, or JDBC to anything JDBC supports. VloamDb is not trying to replace that.',
      },
    ],
    switchTriggers: [
      'You wait on DBeaver startup just to run one MySQL query',
      'Your team standardized on MySQL but still ships a universal client',
      'You want keyboard-first table search without plugins',
    ],
    comparisonHeading: 'DBeaver vs VloamDb for MySQL developers',
    comparison: [
      { label: 'App weight', them: 'Universal JDBC shell', us: 'MySQL-only native app' },
      { label: 'Daily loop', them: 'Tree + SQL editor + plugins', us: 'Connect → Shift×2 → SQL' },
      { label: 'Target user', them: 'DBA + polyglot dev', us: 'App developers on MySQL' },
      { label: 'Pricing', them: 'Community + Enterprise', us: 'Trial + one-time unlock' },
    ],
    comparisonThemLabel: 'DBeaver',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'Use DBeaver when the database landscape is messy. Download VloamDb when MySQL is the only tab you open all week—trial first, unlock once.',
    faq: [
      {
        q: 'Can VloamDb connect to Postgres or Oracle?',
        a: 'No—by design. Keep DBeaver for those engines and use VloamDb for MySQL daily work.',
      },
      {
        q: 'How do I download and try it?',
        a: 'Grab the macOS or Windows installer from the buttons on this page. Sign in for 15 days of full access; unlock is a one-time $4.99 payment, not a subscription.',
      },
      {
        q: 'Does it import DBeaver connections?',
        a: 'Not automatically—recreate named connections in VloamDb. Credentials stay on your machine.',
      },
      {
        q: 'SSH and SSL?',
        a: 'Named MySQL connections support SSH tunnels where your environment requires them.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'dbeaver'),
    related: [
      { href: '/db/mysql-client/', label: 'MySQL client hub & downloads' },
      { href: '/db/articles/mysql-client-windows/', label: 'MySQL client for Windows' },
      { href: '/db/features/shift-search/', label: 'Double-Shift search' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'dbeaver',
    title: 'DBeaver 替代 — 专注 MySQL 轻量客户端 | VloamDb',
    description:
      'DBeaver 跑 MySQL 太重？下载 VloamDb（macOS / Windows）：键盘搜表、生产只读、15 天试用后一次性解锁。',
    kicker: 'DBEAVER 替代',
    h1: 'DBeaver 全能——但若你其实只用 MySQL',
    lead: 'DBeaver 是瑞士军刀。VloamDb 是手术刀：下载 Mac / Windows 版，连 MySQL、找表、写 SQL——不必等通用 JDBC 壳启动。',
    sections: [
      {
        heading: '什么时候 DBeaver 对 MySQL 显得慢',
        body: 'Java 壳、插件堆叠、DBA 面板在管多引擎时很有用，但只为 Staging 跑一条 SELECT 就嫌重。',
        bullets: ['老机器上冷启动慢', '找表仍依赖大树导航', '用不到的企业功能也占资源'],
      },
      {
        heading: 'VloamDb 砍掉什么',
        body: '没有插件市场——只有 MySQL 连接、收藏库、双击 Shift 搜表、SQL 控制台和流畅表格。',
        bullets: ['原生 Mac/Windows，更轻', 'IDEA 风格快捷键开箱即用', '内置生产只读连接'],
      },
      {
        heading: '先试轻的那条路',
        body: '下载 VloamDb，登录开 15 天试用，连上你在 DBeaver 里用的同一条 Staging MySQL。若痛点是冷启动和点树，一个早上就能感觉到差别。多引擎或 DBA 日子仍可保留 DBeaver。',
      },
      {
        heading: '继续用 DBeaver 当',
        body: '需要跨引擎 ER 图、团队 DBA 工具链或任意 JDBC。VloamDb 不打算替代这些场景。',
      },
    ],
    switchTriggers: [
      '打开 DBeaver 只为跑一条 MySQL，却要等半天启动',
      '团队只用 MySQL，却全员背着通用客户端',
      '想要不用装插件的键盘搜表',
    ],
    comparisonHeading: 'DBeaver 与 VloamDb（MySQL 开发者视角）',
    comparison: [
      { label: '体量', them: '通用 JDBC 外壳', us: 'MySQL 专用原生应用' },
      { label: '日常链路', them: '树 + SQL + 插件', us: '连接 → 双击 Shift → SQL' },
      { label: '目标用户', them: 'DBA + 多库开发', us: 'MySQL 应用开发' },
      { label: '付费', them: '社区版 + 企业版', us: '试用 + 一次性解锁' },
    ],
    comparisonThemLabel: 'DBeaver',
    comparisonUsLabel: 'VloamDb',
    verdict:
      '数据库环境复杂时用 DBeaver；若一整周只开 MySQL，先下载试用 VloamDb——把链路压到最短，合适再一次性解锁。',
    faq: [
      { q: '能连 Postgres / Oracle 吗？', a: '不能，刻意只做 MySQL。其他引擎继续用 DBeaver。' },
      {
        q: '怎么下载试用？',
        a: '点本页 macOS / Windows 下载按钮。登录后全功能 15 天；解锁一次性 $4.99，不是订阅。',
      },
      { q: '能导入 DBeaver 连接吗？', a: '暂不支持自动导入，在 VloamDb 重建连接即可，凭据留本机。' },
      { q: 'SSH 与 SSL？', a: '命名连接可按环境配置 SSH 隧道。' },
    ],
    peerLinks: dbPeerLinks('zh', 'dbeaver'),
    related: [
      { href: '/zh/db/mysql-client/', label: 'MySQL 客户端选型与下载' },
      { href: '/zh/db/articles/mysql-client-windows/', label: 'Windows MySQL 客户端' },
      { href: '/zh/db/features/shift-search/', label: '双击 Shift 搜表' },
    ],
  },
};

export const mysqlWindowsGuide: L = {
  en: {
    category: 'articles',
    slug: 'mysql-client-windows',
    order: 30,
    title: 'MySQL Client for Windows 2026: Fast Download Checklist | VloamDb',
    description:
      'Choose a fast MySQL client for Windows 10/11: SSH, read-only production, keyboard search. Download VloamDb for a 15-day trial, then one-time unlock.',
    kicker: 'WINDOWS GUIDE',
    h1: 'MySQL client for Windows: download checklist',
    lead: 'Avoid Electron bloat if you can. Prioritize native feel, safe prod connections, and shortcuts that match your IDE—then download a trial and run your Monday loop.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-10-11',
    author: 'VloamDb product team',
    authorHref: '/about/',
    readingMinutes: 4,
    sections: [
      {
        heading: 'Daily workflow checklist',
        body: 'Connect → find table → run SQL → export rows. Your client should make those four steps fast, not showcase fifteen database engines.',
        bullets: [
          'Named connections + SSH tunnel',
          'Read-only mode for production',
          'Table search without clicking the tree',
        ],
      },
      {
        heading: 'Windows-specific checks',
        body: 'Prefer a lean installer, predictable shortcuts (no fight with IME or sticky Shift), and a cold start that does not stall your first query.',
        bullets: [
          'Works on Windows 10/11 without a heavy runtime tax',
          'Shortcuts remap cleanly in Settings',
          'Staging connection first—keep production read-only',
        ],
      },
      {
        heading: 'Suites vs focused clients',
        body: 'Universal JDBC tools and multi-engine suites win for DBA days. If MySQL is the only tab you open all week, a focused Windows client usually wins on startup and mental load.',
      },
      {
        heading: 'Try before you standardize',
        body: 'Download the Windows build, sign in for the 15-day trial, connect to staging, and recreate one named connection. Open a daily database, Double-Shift a table, run a SELECT, filter the grid. Keep your current tool until you are sure.',
      },
      {
        heading: 'Try VloamDb on Windows',
        body: 'VloamDb is a MySQL-only desktop client for macOS and Windows: Double-Shift table search, starred databases / groups, production color tags with optional read-only, and local-first data. Trial is full-app for 15 days after sign-in; unlock is one-time $4.99—not an auto-renewing seat.',
      },
    ],
    sources: [
      { href: 'https://dev.mysql.com/doc/', label: 'MySQL Reference Manual — official docs' },
      { href: 'https://www.heidisql.com/', label: 'HeidiSQL — official product page' },
      { href: 'https://dbeaver.io/', label: 'DBeaver — official product page' },
      { href: 'https://stackoverflow.com/questions/tagged/mysql+windows', label: 'Stack Overflow — MySQL on Windows' },
      { href: 'https://www.reddit.com/r/mysql/', label: 'Reddit — r/mysql' },
      { href: 'https://dba.stackexchange.com/questions/tagged/mysql', label: 'Database Administrators — MySQL' },
    ],
    faq: [
      {
        q: 'Where do I download VloamDb for Windows?',
        a: 'Use the Download for Windows button on this page (or the home page). Install the .exe, sign in, and the 15-day trial starts inside the app.',
      },
      {
        q: 'Is it free?',
        a: 'Sign in for a 15-day full-app trial. Long-term use is a one-time unlock, not a monthly seat fee.',
      },
    ],
    related: [
      { href: '/db/mysql-client/', label: 'MySQL client hub & downloads' },
      { href: '/db/articles/mysql-client-recommendations/', label: 'Best MySQL clients compared' },
      { href: '/db/articles/mysql-client-mac/', label: 'MySQL client for Mac' },
      { href: '/db/alternatives/dbeaver/', label: 'DBeaver alternative' },
    ],
  },
  zh: {
    category: 'articles',
    slug: 'mysql-client-windows',
    order: 30,
    title: '2026 Windows MySQL 客户端怎么选（含下载试用）| VloamDb',
    description:
      'Windows 10/11 MySQL 客户端怎么选：SSH、生产只读、键盘搜表。下载 VloamDb，登录试用 15 天，再一次性解锁。',
    kicker: 'WINDOWS 指南',
    h1: 'Windows MySQL 客户端：下载前先看这几条',
    lead: '尽量避开臃肿壳。优先原生体验、安全的生产连接、和 IDE 一致的快捷键——再下载试用跑一遍周一早上流程。',
    publishedDate: '2026-08-24',
    updatedDate: '2026-10-11',
    author: 'VloamDb 产品团队',
    authorHref: '/zh/about/',
    readingMinutes: 4,
    sections: [
      {
        heading: '按日常流程选型',
        body: '连库 → 找表 → 跑 SQL → 导数据。客户端应让这四步变快，而不是展示十五种数据库。',
        bullets: ['命名连接 + SSH', '生产库只读', '不必点树就能搜表'],
      },
      {
        heading: 'Windows 上额外看什么',
        body: '安装包要轻、快捷键可改、冷启动别拖住第一条查询。',
        bullets: ['Windows 10/11 可直接用', '设置里能改快捷键', '先连 Staging，生产建议只读'],
      },
      {
        heading: '套件 vs 专注客户端',
        body: '通用 JDBC 和多引擎套件适合 DBA 日子。若一整周只开 MySQL，专注客户端通常在启动速度和心智负担上更划算。',
      },
      {
        heading: '先试用再推广给团队',
        body: '下载 Windows 安装包，登录开 15 天试用，连 Staging，重建一条命名连接。打开每天用的库，双击 Shift 找表、跑 SELECT、筛结果。没想清楚前可继续用现有工具。',
      },
      {
        heading: '在 Windows 上试 VloamDb',
        body: 'VloamDb 是面向 macOS / Windows 的 MySQL 专用桌面客户端：双击 Shift 搜表、收藏库 / 分组、生产颜色标记与可选只读、数据默认本地。登录后全功能试用 15 天；合适再一次性 $4.99 解锁——不是按席位自动续费。',
      },
    ],
    sources: [
      { href: 'https://dev.mysql.com/doc/', label: 'MySQL 官方文档' },
      { href: 'https://www.heidisql.com/', label: 'HeidiSQL 官方产品页' },
      { href: 'https://dbeaver.io/', label: 'DBeaver 官方产品页' },
      { href: 'https://stackoverflow.com/questions/tagged/mysql+windows', label: 'Stack Overflow — MySQL on Windows' },
      { href: 'https://www.reddit.com/r/mysql/', label: 'Reddit — r/mysql' },
      { href: 'https://www.zhihu.com/topic/19559430', label: '知乎 — MySQL 话题' },
    ],
    faq: [
      {
        q: 'Windows 版从哪下载？',
        a: '点本页「下载 Windows 版」（或首页按钮）安装 .exe，登录后在应用内开始 15 天试用。',
      },
      {
        q: '免费吗？',
        a: '登录后全功能试用 15 天。长期使用为一次性解锁，不是按月席位费。',
      },
    ],
    related: [
      { href: '/zh/db/mysql-client/', label: 'MySQL 客户端选型与下载' },
      { href: '/zh/db/articles/mysql-client-recommendations/', label: '6 款 MySQL 客户端对比' },
      { href: '/zh/db/articles/mysql-client-mac/', label: 'Mac MySQL 客户端' },
      { href: '/zh/db/alternatives/dbeaver/', label: 'DBeaver 替代' },
    ],
  },
};
