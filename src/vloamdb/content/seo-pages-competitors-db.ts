import type { ContentPageData } from '../../shared/content/types';

type L = { en: ContentPageData; zh: ContentPageData };

export const DB_PEER_SLUGS = [
  'navicat',
  'tableplus',
  'dbeaver',
  'beekeeper-studio',
  'datagrip',
  'mysql-workbench',
  'heidi-sql',
] as const;

export function dbPeerLinks(lang: 'en' | 'zh', exclude: string) {
  const labels: Record<string, { en: string; zh: string }> = {
    navicat: { en: 'Navicat alternative', zh: 'Navicat 替代' },
    tableplus: { en: 'TablePlus alternative', zh: 'TablePlus 替代' },
    dbeaver: { en: 'DBeaver alternative', zh: 'DBeaver 替代' },
    'beekeeper-studio': { en: 'Beekeeper alternative', zh: 'Beekeeper 替代' },
    datagrip: { en: 'DataGrip alternative', zh: 'DataGrip 替代' },
    'mysql-workbench': { en: 'MySQL Workbench alternative', zh: 'MySQL Workbench 替代' },
    'heidi-sql': { en: 'HeidiSQL alternative', zh: 'HeidiSQL 替代' },
  };
  const prefix = lang === 'zh' ? '/zh/alternatives/' : '/alternatives/';
  return DB_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `${prefix}${slug}/`,
    label: labels[slug]![lang],
  }));
}

export const datagripPage: L = {
  en: {
    category: 'alternatives',
    slug: 'datagrip',
    title: 'A Lightweight DataGrip Alternative for MySQL | VloamDb',
    description:
      'VloamDb is a lightweight DataGrip alternative for MySQL developers: keyboard-first workflow, production color tags and read-only mode, local-first on macOS and Windows.',
    kicker: 'DATAGRIP ALTERNATIVE',
    h1: 'A lightweight DataGrip alternative for MySQL',
    lead: 'DataGrip is a strong multi-database IDE. VloamDb is the narrower option when MySQL is the job—fast to open, keyboard-first, and careful around production.',
    sections: [
      {
        heading: 'When DataGrip is more than daily MySQL needs',
        body: 'DataGrip excels across Postgres, Redis, Mongo, and more. App teams that only query MySQL often pay for cross-engine tooling and a heavier JVM footprint.',
        bullets: [
          'Subscription tied to the JetBrains ecosystem',
          'Cold start and memory cost on laptops',
          'Advanced features aimed at polyglot DBAs',
        ],
      },
      {
        heading: 'What VloamDb keeps from the JetBrains playbook',
        body: 'Double-Shift table search, SQL console shortcuts, starred databases, and production read-only—tuned for MySQL, not fifteen drivers.',
        bullets: [
          'Keyboard-first table search (Shift×2)',
          'Named connections + optional SSH',
          'Local-first credentials storage',
        ],
      },
      {
        heading: 'Pricing and licensing contrast',
        body: 'DataGrip is subscription-based through JetBrains. VloamDb offers a 15-day full trial after sign-in on macOS and Windows, then a one-time unlock—no recurring seat invoice for a single-engine workflow.',
      },
    ],
    switchTriggers: [
      'Your JetBrains license covers the IDE but not another DataGrip seat',
      'You only connect to MySQL staging and production',
      'You want IDEA-like keys without JVM startup cost',
    ],
    comparisonHeading: 'DataGrip vs VloamDb for MySQL',
    comparison: [
      { label: 'MySQL focus', them: 'Yes (among many engines)', us: 'Yes — MySQL only' },
      { label: 'Keyboard workflow', them: 'Yes', us: 'Yes' },
      { label: 'Multi-database', them: 'Yes', us: 'No' },
      { label: 'Lightweight client', them: 'No', us: 'Yes' },
      { label: 'Full database IDE', them: 'Yes', us: 'No' },
      { label: 'Production safety', them: 'Yes', us: 'Color tags + read-only' },
    ],
    comparisonThemLabel: 'DataGrip',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'Choose DataGrip when you need a full multi-engine IDE. Choose VloamDb when MySQL is the daily job and you want a lighter, keyboard-first client with production color tags and read-only mode.',
    faq: [
      {
        q: 'Does VloamDb support Redis or Postgres like DataGrip?',
        a: 'No—MySQL only. Use DataGrip or another tool for other engines alongside VloamDb.',
      },
      {
        q: 'Are the keyboard shortcuts similar?',
        a: 'Yes—double-Shift search and familiar run keys mirror IntelliJ/DataGrip habits.',
      },
      {
        q: 'Can teams trial before switching?',
        a: 'Yes—download macOS or Windows builds and run your staging Monday routine first.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'datagrip'),
    related: [
      { href: '/db/features/shift-search/', label: 'Double-Shift table search' },
      { href: '/db/articles/mysql-client-mac/', label: 'MySQL client for Mac' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'datagrip',
    title: '轻量 DataGrip 替代 — 专注 MySQL | VloamDb',
    description:
      'VloamDb 是面向 MySQL 开发者的轻量 DataGrip 替代：键盘优先、生产库颜色标记与只读、本地优先，支持 macOS / Windows。',
    kicker: 'DATAGRIP 替代',
    h1: '轻量 DataGrip 替代：专注 MySQL',
    lead: 'DataGrip 是强大的多数据库 IDE。若日常只做 MySQL，VloamDb 更轻、更快，并对生产环境更谨慎。',
    sections: [
      {
        heading: '什么时候 DataGrip 对 MySQL 过重',
        body: 'DataGrip 横跨 Postgres、Redis 等引擎。只做 MySQL 业务开发的团队常为用不到的能力付订阅费，并承担 JVM 启动成本。',
        bullets: ['JetBrains 生态订阅', '笔记本上内存占用', '面向多库 DBA 的高级功能'],
      },
      {
        heading: 'VloamDb 保留的 JetBrains 习惯',
        body: '双击 Shift 搜表、SQL 快捷键、收藏库、生产只读——为 MySQL 调优，而非十五种驱动。',
        bullets: ['键盘优先搜表', '命名连接 + SSH', '凭据留本机'],
      },
      {
        heading: '付费方式对比',
        body: 'DataGrip 走 JetBrains 订阅。VloamDb 登录后可全功能试用 15 天（macOS / Windows），认可后一次性解锁。',
      },
    ],
    switchTriggers: [
      'IDE 有订阅但不想再买一个 DataGrip 席位',
      '日常只连 MySQL 测试库与生产库',
      '想要 IDEA 快捷键但不要 JVM 冷启动',
    ],
    comparisonHeading: 'DataGrip 与 VloamDb（MySQL）对比',
    comparison: [
      { label: 'MySQL 专注', them: '是（多引擎之一）', us: '是 — 只做 MySQL' },
      { label: '键盘工作流', them: '是', us: '是' },
      { label: '多数据库', them: '是', us: '否' },
      { label: '轻量客户端', them: '否', us: '是' },
      { label: '完整数据库 IDE', them: '是', us: '否' },
      { label: '生产安全', them: '是', us: '颜色标记 + 只读' },
    ],
    comparisonThemLabel: 'DataGrip',
    comparisonUsLabel: 'VloamDb',
    verdict:
      '需要完整多引擎 IDE 时选 DataGrip；日常只做 MySQL、想要更轻的键盘优先客户端时选 VloamDb。',
    faq: [
      { q: '能像 DataGrip 一样连 Postgres 吗？', a: '不能，只做 MySQL。其他引擎请与 VloamDb 并用。' },
      { q: '快捷键像吗？', a: '像，双击 Shift 搜表与运行键贴近 IDEA/DataGrip。' },
      { q: '团队能先试用吗？', a: '可以，下载后用 Staging 跑一遍早上流程。' },
    ],
    peerLinks: dbPeerLinks('zh', 'datagrip'),
    related: [
      { href: '/zh/db/features/shift-search/', label: '双击 Shift 搜表' },
      { href: '/zh/db/articles/mysql-client-mac/', label: 'Mac MySQL 客户端' },
    ],
  },
};

export const mysqlWorkbenchPage: L = {
  en: {
    category: 'alternatives',
    slug: 'mysql-workbench',
    title: 'MySQL Workbench Alternative — Lightweight GUI | VloamDb',
    description:
      'MySQL Workbench alternative for daily dev work: faster native client, keyboard table search, read-only production, macOS and Windows trial download.',
    kicker: 'MYSQL WORKBENCH ALTERNATIVE',
    h1: 'MySQL Workbench alternative for everyday dev queries',
    lead: 'MySQL Workbench is free and official—but slow for the connect → find table → run SQL loop. A MySQL Workbench alternative like VloamDb targets developers who live in SELECT statements, not schema modeling.',
    sections: [
      {
        heading: 'Where Workbench shows its age',
        body: 'Modeling, migration, and server admin tools add weight when you only need a grid and a SQL editor.',
        bullets: [
          'Heavy UI for simple browse tasks',
          'Table search often means expanding schemas manually',
          'Mixed reviews on Apple Silicon and Windows 11 feel',
        ],
      },
      {
        heading: 'What a daily-driver client adds',
        body: 'VloamDb drops modeling suites for double-Shift search, starred databases, SQL history, and read-only production tags.',
      },
      {
        heading: 'When to keep Workbench installed',
        body: 'Reverse-engineer ER diagrams, run server admin wizards, or use Oracle’s migration tools—Workbench still fits. Use VloamDb beside it for hourly MySQL access.',
      },
    ],
    switchTriggers: [
      'You never open the modeling tab but launch Workbench daily',
      'Finding a table takes more clicks than writing the query',
      'You want read-only prod connections without admin clutter',
    ],
    comparisonHeading: 'MySQL Workbench vs VloamDb',
    comparison: [
      { label: 'Focus', them: 'Model + admin + SQL', us: 'Daily connect + SQL' },
      { label: 'Table find', them: 'Schema tree', us: 'Double-Shift palette' },
      { label: 'Cost', them: 'Free (Oracle)', us: 'Trial + one-time unlock' },
      { label: 'Platforms', them: 'Mac / Windows / Linux', us: 'macOS + Windows' },
    ],
    comparisonThemLabel: 'MySQL Workbench',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'Free beats paid when you need modeling. VloamDb wins as a MySQL Workbench alternative when speed and keyboard flow matter more than ER diagrams.',
    faq: [
      {
        q: 'Is VloamDb free like Workbench?',
        a: 'Sign in for a 15-day full-app trial; long-term use needs a one-time unlock—not a subscription.',
      },
      {
        q: 'Does it replace Workbench migrations?',
        a: 'No—keep Workbench for modeling/migration; use VloamDb for daily queries.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'mysql-workbench'),
    related: [
      { href: '/db/articles/mysql-client-windows/', label: 'MySQL client for Windows' },
      { href: '/db/alternatives/dbeaver/', label: 'DBeaver alternative' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'mysql-workbench',
    title: 'MySQL Workbench 替代 — 轻量图形客户端 | VloamDb',
    description:
      'MySQL Workbench 替代方案：更快的原生 MySQL 图形客户端，键盘搜表、生产只读，支持 macOS / Windows 试用与下载。',
    kicker: 'MYSQL WORKBENCH 替代',
    h1: 'MySQL Workbench 替代：面向日常查库的开发客户端',
    lead: 'MySQL Workbench 免费官方，但「连库 → 找表 → 写 SQL」往往偏慢。VloamDb 作为 MySQL Workbench 替代，专注开发者日常查询而非建模。',
    sections: [
      {
        heading: 'Workbench 显老的地方',
        body: '建模、迁移、服务器管理对 hourly 查表来说太重。',
        bullets: ['简单浏览也界面臃肿', '找表常靠展开 schema', 'Apple Silicon / Win11 体验参差'],
      },
      {
        heading: '日常客户端补什么',
        body: '去掉建模套件，换成双击 Shift 搜表、收藏库、SQL 历史与生产只读标记。',
      },
      {
        heading: '何时保留 Workbench',
        body: '逆向 ER 图、迁移向导仍用 Workbench； hourly 访问用 VloamDb 并排安装。',
      },
    ],
    switchTriggers: [
      '从不打开建模页却每天启动 Workbench',
      '找表比写 SQL 还费时间',
      '需要生产只读但不想看管理员工具',
    ],
    comparisonHeading: 'MySQL Workbench 与 VloamDb 对比',
    comparison: [
      { label: '定位', them: '建模 + 管理 + SQL', us: '日常连接 + SQL' },
      { label: '找表', them: 'Schema 树', us: '双击 Shift 面板' },
      { label: '费用', them: '免费', us: '试用 + 一次性解锁' },
      { label: '平台', them: '含 Linux', us: 'macOS + Windows' },
    ],
    comparisonThemLabel: 'MySQL Workbench',
    comparisonUsLabel: 'VloamDb',
    verdict:
      '要建模继续用 Workbench；要速度选 VloamDb 这类 MySQL 客户端平替。',
    faq: [
      { q: '像 Workbench 一样免费吗？', a: '登录后可全功能试用 15 天；长期使用需一次性解锁。' },
      { q: '能替代迁移工具吗？', a: '不能，迁移建模留 Workbench，日常查询用 VloamDb。' },
    ],
    peerLinks: dbPeerLinks('zh', 'mysql-workbench'),
    related: [
      { href: '/zh/db/articles/mysql-client-windows/', label: 'Windows MySQL 客户端' },
      { href: '/zh/db/alternatives/dbeaver/', label: 'DBeaver 替代' },
    ],
  },
};

export const heidiSqlPage: L = {
  en: {
    category: 'alternatives',
    slug: 'heidi-sql',
    title: 'HeidiSQL Alternative — MySQL Client for Mac & Windows',
    description:
      'Compare HeidiSQL with a focused MySQL client. VloamDb adds double-Shift table search, color-tagged connections, and production read-only on Mac and Windows.',
    kicker: 'HEIDISQL ALTERNATIVE',
    h1: 'A HeidiSQL alternative for keyboard-first MySQL work',
    lead: 'HeidiSQL is free, open source, and now available on Windows, Linux, and macOS. VloamDb is the narrower option for MySQL developers who value palette search, starred databases, and an obvious read-only production workflow.',
    sections: [
      {
        heading: 'Why a HeidiSQL user may still compare',
        body: 'Platform support is no longer the deciding factor. The difference is daily interaction: VloamDb reduces tree navigation and makes sensitive connections visually distinct.',
        bullets: [
          'Double-Shift palette instead of repeated tree navigation',
          'Starred databases for the schemas you reopen every day',
          'Color tags and optional read-only mode for production',
        ],
      },
      {
        heading: 'Cross-platform daily workflow',
        body: 'VloamDb ships .dmg and .exe with the same shortcuts: double-Shift search, starred DBs, SQL console, read-only production.',
      },
    ],
    switchTriggers: [
      'Finding a table still means navigating long trees',
      'You want production connections to look different and stay read-only',
      'Your database work is MySQL-only on Mac and Windows',
    ],
    comparisonHeading: 'HeidiSQL vs VloamDb',
    comparison: [
      { label: 'Platforms', them: 'Windows, Linux, macOS', us: 'macOS, Windows' },
      { label: 'Database scope', them: 'Multiple engines', us: 'MySQL only' },
      { label: 'Search', them: 'Filter lists', us: 'Double-Shift palette' },
      { label: 'Pricing', them: 'Free / donate', us: 'Trial + one-time unlock' },
    ],
    comparisonThemLabel: 'HeidiSQL',
    comparisonUsLabel: 'VloamDb',
    verdict:
      'Choose HeidiSQL when free, open-source, multi-engine coverage matters most. Try VloamDb when MySQL is the job and keyboard search plus production safeguards save more time.',
    faq: [
      {
        q: 'Can I import HeidiSQL session exports?',
        a: 'Recreate connections manually—credentials stay local. Most devs mirror host/user/database in minutes.',
      },
    ],
    peerLinks: dbPeerLinks('en', 'heidi-sql'),
    related: [
      { href: '/db/alternatives/mysql-workbench/', label: 'MySQL Workbench alternative' },
      { href: '/db/articles/mysql-client-windows/', label: 'Windows MySQL client guide' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'heidi-sql',
    title: 'HeidiSQL 替代 — Mac/Windows MySQL 客户端 | VloamDb',
    description:
      '对比 HeidiSQL 与 MySQL 专用客户端。VloamDb 提供双击 Shift 搜表、连接颜色和生产只读，支持 macOS / Windows 试用。',
    kicker: 'HEIDISQL 替代',
    h1: 'HeidiSQL 替代：更偏键盘流的 MySQL 客户端',
    lead: 'HeidiSQL 免费、开源，目前已经支持 Windows、Linux 和 macOS。VloamDb 的范围更窄，适合只做 MySQL，并重视面板搜表、收藏库和生产只读的开发者。',
    sections: [
      {
        heading: '为什么还会比较 HeidiSQL 替代',
        body: '平台已不是主要差异，日常操作方式才是。VloamDb 减少连接树导航，并让敏感连接更容易识别。',
        bullets: ['双击 Shift 打开搜表面板', '收藏每天重复打开的数据库', '生产连接支持颜色标记和可选只读'],
      },
      {
        heading: '跨平台同一套流程',
        body: 'VloamDb 提供 .dmg 与 .exe，快捷键一致：双击 Shift、收藏库、SQL 控制台、生产只读。',
      },
    ],
    switchTriggers: [
      '找表仍要反复展开很长的连接树',
      '希望生产连接一眼可辨并保持只读',
      '日常只用 MySQL，设备是 Mac 或 Windows',
    ],
    comparisonHeading: 'HeidiSQL 与 VloamDb 对比',
    comparison: [
      { label: '平台', them: 'Windows、Linux、macOS', us: 'macOS、Windows' },
      { label: '数据库范围', them: '多种引擎', us: '仅 MySQL' },
      { label: '搜表', them: '列表筛选', us: '双击 Shift 面板' },
      { label: '付费', them: '免费/捐赠', us: '试用 + 一次性解锁' },
    ],
    comparisonThemLabel: 'HeidiSQL',
    comparisonUsLabel: 'VloamDb',
    verdict:
      '重视免费、开源和多引擎时选 HeidiSQL；只做 MySQL，并看重键盘搜表与生产保护时，再试 VloamDb。',
    faq: [{ q: '能导入 HeidiSQL 会话吗？', a: '需手动重建连接，凭据留本机，一般几分钟完成。' }],
    peerLinks: dbPeerLinks('zh', 'heidi-sql'),
    related: [
      { href: '/zh/db/alternatives/mysql-workbench/', label: 'MySQL Workbench 替代' },
      { href: '/zh/db/articles/mysql-client-windows/', label: 'Windows MySQL 指南' },
    ],
  },
};
