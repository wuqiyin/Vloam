import type { ContentPageData } from '../../shared/content/types';

type L = { en: ContentPageData; zh: ContentPageData };

function related(
  lang: 'en' | 'zh',
  items: Array<{ slug: string; en: string; zh: string }>,
): Array<{ href: string; label: string }> {
  const prefix = lang === 'zh' ? '/zh/features/' : '/features/';
  return items.map((item) => ({
    href: `${prefix}${item.slug}/`,
    label: lang === 'zh' ? item.zh : item.en,
  }));
}

const R = {
  search: { slug: 'shift-search', en: 'Double-Shift search', zh: '双击 Shift 搜表' },
  readonly: { slug: 'production-readonly', en: 'Production read-only', zh: '生产库只读' },
  connections: { slug: 'connections', en: 'Connections & SSH', zh: '连接与 SSH' },
  starred: { slug: 'starred-databases', en: 'Starred databases', zh: '收藏库' },
  sql: { slug: 'sql-console', en: 'SQL console', zh: 'SQL 控制台' },
  grid: { slug: 'results-grid', en: 'Results grid', zh: '结果表格' },
  io: { slug: 'import-export', en: 'Import & export', zh: '导入导出' },
  themes: { slug: 'themes-and-shortcuts', en: 'Themes & shortcuts', zh: '主题与快捷键' },
} as const;

export const shiftSearchPage: L = {
  en: {
    category: 'features',
    slug: 'shift-search',
    title: 'Double-Shift MySQL Table Search — IDEA-Style | VloamDb',
    description:
      'Stop drilling the sidebar tree. Double-Shift finds any MySQL table by name and jumps to data. Download VloamDb for Mac or Windows—15-day trial included.',
    kicker: 'SHIFT ×2 SEARCH',
    h1: 'Double-Shift MySQL table search (IDEA-style)',
    lead: 'The same muscle memory as IntelliJ: open search, type a table name, press Enter—no hunting through hundreds of nodes. Download VloamDb and try it on your own schema.',
    tags: ['mysql-client', 'table-search', 'keyboard', 'feature'],
    quickAnswer:
      'VloamDb opens an IDEA-style Double-Shift palette so you can find any MySQL table by name and jump straight into the data grid—without drilling a sidebar tree.',
    keyPoints: [
      'Double-Shift works from anywhere in the workspace',
      'Space-token match with highlight for long table names',
      'Pairs with starred databases for morning reopen habits',
      '15-day trial on macOS and Windows after sign-in',
    ],
    sections: [
      {
        heading: 'How to search MySQL tables without the sidebar tree',
        body: 'You already know the table name. The client should not make you click ten times to get there—especially on schemas with hundreds of tables.',
        bullets: [
          'Works from anywhere in the workspace',
          'Space-token match with highlight',
          'Jump straight into the data grid',
          'Remap the shortcut in Settings if you want',
        ],
      },
      {
        heading: 'When large schemas make tree navigation slow',
        body: 'Star or group the databases you open every morning, then Double-Shift when you need a table inside them. Search replaces scroll-and-expand as the default habit.',
      },
      {
        heading: 'Try Double-Shift on your own MySQL',
        body: 'Download the macOS or Windows build, sign in for the 15-day trial, connect to staging, and Double-Shift a table you open every day. If the tree was the bottleneck, you will feel the difference in one morning.',
      },
    ],
    faq: [
      {
        q: 'Which shortcut is it?',
        a: 'Double-Shift by default—similar to IntelliJ’s search gesture. You can change it in Settings.',
      },
      {
        q: 'Does holding Shift open search on Windows?',
        a: 'No. Recent builds ignore long Shift holds so false opens are rare.',
      },
      {
        q: 'How do I download VloamDb?',
        a: 'Use the download buttons on this page. Trial is 15 days after sign-in; unlock is one-time.',
      },
    ],
    related: [
      { href: '/db/mysql-client/', label: 'MySQL client hub & downloads' },
      ...related('en', [R.starred, R.sql, R.themes, R.readonly]),
    ],
  },
  zh: {
    category: 'features',
    slug: 'shift-search',
    title: '双击 Shift 搜 MySQL 表 — IDEA 风格 | VloamDb',
    description:
      '不必在侧边栏翻树。双击 Shift 按表名直达数据。下载 VloamDb（macOS / Windows），登录试用 15 天。',
    kicker: '双击 Shift 搜表',
    h1: '双击 Shift 搜 MySQL 表（IDEA 风格）',
    lead: '和 IDEA 一样的肌肉记忆：搜一下、输入表名、回车——不用在几百张表里点来点去。下载后用自己的库试一次就知道。',
    tags: ['mysql-client', 'table-search', 'keyboard', 'feature'],
    quickAnswer:
      'VloamDb 提供 IDEA 风格的双击 Shift 搜表面板：按表名匹配后直达数据表格，不必在侧边栏大树里点来点去。',
    keyPoints: [
      '工作区内随时可开搜表面板',
      '空格分词匹配并高亮长表名',
      '可与收藏库配合，减少每天翻树',
      'macOS / Windows 登录后试用 15 天',
    ],
    sections: [
      {
        heading: '怎样不用点树就能搜到 MySQL 表',
        body: '你已经知道表名，客户端不该让你点十下才到——尤其是几百张表的大库。',
        bullets: [
          '工作区内随时可用',
          '空格分词匹配并高亮',
          '选中后直达数据表格',
          '可在设置里改快捷键',
        ],
      },
      {
        heading: '大库侧边栏为什么会拖慢日常',
        body: '先收藏或分组早上看的库，再用双击 Shift 在库里找表。搜索应成为默认习惯，而不是滚动展开。',
      },
      {
        heading: '用你自己的 MySQL 试一次',
        body: '下载 macOS / Windows 安装包，登录开 15 天试用，连 Staging，对每天打开的那张表按一次双击 Shift。若痛点是点树，一个早上就能感觉到差别。',
      },
    ],
    faq: [
      {
        q: '快捷键是什么？',
        a: '默认双击 Shift，类似 IntelliJ 的搜索手势。可在设置里修改。',
      },
      {
        q: 'Windows 长按 Shift 会误弹吗？',
        a: '近期版本已忽略长按，减少误触发。',
      },
      {
        q: '怎么下载？',
        a: '点本页下载按钮。登录后试用 15 天；长期使用为一次性解锁。',
      },
    ],
    related: [
      { href: '/zh/db/mysql-client/', label: 'MySQL 客户端选型与下载' },
      ...related('zh', [R.starred, R.sql, R.themes, R.readonly]),
    ],
  },
};

export const productionReadonlyPage: L = {
  en: {
    category: 'features',
    slug: 'production-readonly',
    title: 'Read-Only MySQL Connections for Production | VloamDb',
    description:
      'Color-tag production databases and enable read-only mode so accidental writes are blocked. Safer daily MySQL client for macOS and Windows.',
    kicker: 'PRODUCTION SAFETY',
    h1: 'Read-only MySQL connections for production',
    lead: 'One wrong click on prod hurts. VloamDb makes production obvious with color labels and optional read-only mode.',
    tags: ['mysql-client', 'production', 'read-only', 'feature'],
    quickAnswer:
      'Mark production MySQL connections with color tags and enable read-only mode so accidental writes—including import/export—are blocked in the client before they become incidents.',
    keyPoints: [
      'Color tags make staging and production look different',
      'Read-only blocks writes while SELECT still works',
      'Import/export respects read-only',
      'Credentials stay on your machine',
    ],
    sections: [
      {
        heading: 'How to tell production MySQL apart from staging',
        body: 'Name connections clearly and assign color tags so staging and production never look the same in the sidebar—especially when you keep many environments open.',
      },
      {
        heading: 'When to enable MySQL read-only mode',
        body: 'Turn on read-only for sensitive connections. Writes are blocked before they become incidents. Import and export also respect read-only.',
        bullets: [
          'Optional SSH tunnel',
          'Still browse tables and run SELECT',
          'Credentials stay on your machine',
        ],
      },
      {
        heading: 'Trial it on a staging clone of production',
        body: 'Download VloamDb, recreate one production-like connection as read-only, and confirm UI cues plus write blocks match how your team works before you standardize.',
      },
    ],
    related: related('en', [R.connections, R.search, R.grid]),
  },
  zh: {
    category: 'features',
    slug: 'production-readonly',
    title: 'MySQL 生产库只读连接 — 颜色标记 | VloamDb',
    description:
      '生产库颜色标记与只读模式，误写入在客户端层被拦住。更安全的日常 MySQL 桌面客户端，支持 macOS 与 Windows 免费试用下载。',
    kicker: '生产环境',
    h1: 'MySQL 生产库只读连接与颜色标记',
    lead: '生产环境点错一次就出事。VloamDb 用颜色标签和只读模式，让危险连接足够显眼。',
    tags: ['mysql-client', 'production', 'read-only', 'feature'],
    quickAnswer:
      '给生产 MySQL 连接加颜色标记，并开启只读：误写入（含导入导出）会在客户端层被拦住，仍可浏览与 SELECT。',
    keyPoints: [
      '颜色标记区分 Staging / Production',
      '只读拦住写入，SELECT 仍可用',
      '导入导出同样遵守只读',
      '凭据默认留本机',
    ],
    sections: [
      {
        heading: '怎么一眼区分生产库和测试库',
        body: '连接命名 + 颜色标记，Staging 和 Production 不会在侧边栏里长得一样——尤其是多环境同时开着的时候。',
      },
      {
        heading: '什么时候该开 MySQL 只读',
        body: '敏感连接开启只读，写入在客户端层就被拦住。导入导出也会遵守只读。',
        bullets: ['可选 SSH 隧道', '仍可浏览与 SELECT', '凭据留本机'],
      },
      {
        heading: '先用 Staging 克隆验证',
        body: '下载 VloamDb，建一条接近生产的只读连接，确认颜色提示和写入拦截符合团队习惯，再决定是否推广。',
      },
    ],
    related: related('zh', [R.connections, R.search, R.grid]),
  },
};

export const connectionsPage: L = {
  en: {
    category: 'features',
    slug: 'connections',
    title: 'MySQL Connections with SSH Tunnel | VloamDb',
    description:
      'Named MySQL connections with color tags, optional SSH tunnel (password or key), test connection, and local-only credentials on macOS and Windows.',
    kicker: 'CONNECTIONS',
    h1: 'MySQL connections with SSH tunnel',
    lead: 'Save named MySQL connections on your machine. Add SSH when your network needs it. Color tags keep prod and staging apart.',
    tags: ['mysql-client', 'ssh', 'connections', 'feature'],
    quickAnswer:
      'VloamDb stores named MySQL connections locally with optional SSH (password or key), color tags, and a test-before-save flow so daily reopen stays fast and predictable.',
    keyPoints: [
      'Named connections reopen in one click',
      'SSH tunnel supports password or private key',
      'Test connection before you save',
      'Color tags separate prod and staging',
    ],
    sections: [
      {
        heading: 'What to save on a daily MySQL connection',
        body: 'Host, port, user, and password—plus options that matter in real teams.',
        bullets: [
          'Named connections you can reopen fast',
          'SSH tunnel with password or private key',
          'Test connection before you save and forget',
          'Refresh the database list when schemas change',
        ],
      },
      {
        heading: 'When you need an SSH tunnel for MySQL',
        body: 'Many staging and production hosts are reachable only through a bastion. Configure the tunnel once on the named connection instead of opening a separate terminal every morning.',
      },
      {
        heading: 'Keep credentials local-first',
        body: 'Connection secrets stay on your machine by default. Recreate connections when you switch machines—there is no cloud sync of passwords to maintain.',
      },
    ],
    related: related('en', [R.readonly, R.starred, R.sql]),
  },
  zh: {
    category: 'features',
    slug: 'connections',
    title: 'MySQL 连接与 SSH 隧道 — Mac/Windows | VloamDb',
    description:
      '命名 MySQL 连接、颜色标记、可选 SSH 隧道（密码或私钥）、测试连接；凭据默认留本机。支持 macOS / Windows 试用下载。',
    kicker: '连接',
    h1: 'MySQL 命名连接与 SSH 隧道',
    lead: '在本机保存命名 MySQL 连接。需要时加 SSH。颜色标记分清生产与测试。',
    tags: ['mysql-client', 'ssh', 'connections', 'feature'],
    quickAnswer:
      'VloamDb 在本机保存命名 MySQL 连接，支持可选 SSH（密码或私钥）、颜色标记与保存前测试，让每天打开方式固定、可预期。',
    keyPoints: [
      '命名连接一键重开',
      'SSH 支持密码或私钥',
      '保存前可测试连接',
      '颜色标记区分生产与测试',
    ],
    sections: [
      {
        heading: '日常 MySQL 连接要存哪些字段',
        body: '主机、端口、账号、密码——以及团队里真正用得到的选项。',
        bullets: [
          '命名连接，下次一键打开',
          'SSH 隧道支持密码或私钥',
          '保存前可测试连接',
          '库列表变化时可刷新',
        ],
      },
      {
        heading: '什么时候需要给 MySQL 加 SSH 隧道',
        body: '很多 Staging / 生产只能走跳板机。把隧道配在命名连接上，不必每天另开终端。',
      },
      {
        heading: '凭据默认留在本机',
        body: '连接密钥默认不上传。换电脑时重建连接即可——没有云端密码同步要维护。',
      },
    ],
    related: related('zh', [R.readonly, R.starred, R.sql]),
  },
};

export const starredDatabasesPage: L = {
  en: {
    category: 'features',
    slug: 'starred-databases',
    title: 'Starred MySQL Databases — Fast Reopen | VloamDb',
    description:
      'Star frequent MySQL databases and reopen them as Connection/Database—no drilling the tree every morning. macOS and Windows.',
    kicker: 'STARRED DATABASES',
    h1: 'Starred MySQL databases for fast reopen',
    lead: 'Star the databases you open every day. They show as Connection/Database so morning startup stays short.',
    tags: ['mysql-client', 'starred', 'workflow', 'feature'],
    quickAnswer:
      'Star frequent MySQL databases in VloamDb and reopen them as Connection/Database in one click—then Double-Shift to the table—so morning startup skips the connection tree.',
    keyPoints: [
      'Star per connection/database',
      'Welcome screen shortcuts for recent + starred',
      'Pairs with Double-Shift table search',
      'Less sidebar drilling every morning',
    ],
    sections: [
      {
        heading: 'How to reopen MySQL databases without drilling the tree',
        body: 'Large connection trees waste time. Stars put your real daily databases one click away—then Double-Shift finds the table.',
        bullets: [
          'Star per connection/database',
          'Welcome screen recent + starred shortcuts',
          'Open as a workspace tab you already know',
        ],
      },
      {
        heading: 'Who benefits most from starred databases',
        body: 'Backend developers who touch the same two or three schemas every day. If you rotate across dozens of DBA targets, keep a universal tool alongside VloamDb.',
      },
      {
        heading: 'Try the morning loop',
        body: 'Download, star your staging database, reopen it tomorrow, then Double-Shift a table. That loop is the product promise—not a feature catalog.',
      },
    ],
    related: related('en', [R.search, R.connections, R.sql]),
  },
  zh: {
    category: 'features',
    slug: 'starred-databases',
    title: '收藏 MySQL 库 — 一键打开常用库 | VloamDb',
    description:
      '收藏常用 MySQL 库，以「连接名/库名」一键打开，不必每天翻连接树。支持 macOS 与 Windows 免费试用下载，以及一次性解锁。',
    kicker: '收藏库',
    h1: '收藏 MySQL 库，一键打开常用库',
    lead: '收藏每天都要开的库。以「连接名/库名」显示，早上开工更快。',
    tags: ['mysql-client', 'starred', 'workflow', 'feature'],
    quickAnswer:
      '在 VloamDb 收藏常用 MySQL 库，以「连接名/库名」一键打开，再用双击 Shift 找表——早上不必先翻连接树。',
    keyPoints: [
      '按连接/库收藏',
      '欢迎页有最近与收藏入口',
      '可与双击 Shift 搜表配合',
      '减少每天点树',
    ],
    sections: [
      {
        heading: '怎样不用翻树就能打开常用 MySQL 库',
        body: '大连接树浪费时间。收藏把真正常用的库放在一键可达——再用双击 Shift 找表。',
        bullets: [
          '按「连接/库」收藏',
          '欢迎页提供最近与收藏入口',
          '打开后就是熟悉的工作区标签',
        ],
      },
      {
        heading: '谁最适合用收藏库',
        body: '每天就那么两三个业务库的后端开发者。若你要在几十个 DBA 目标间轮转，可与通用工具并用。',
      },
      {
        heading: '先跑一遍早间流程',
        body: '下载后收藏 Staging，第二天一键打开，再双击 Shift 找表。这条链路才是产品承诺——不是功能目录。',
      },
    ],
    related: related('zh', [R.search, R.connections, R.sql]),
  },
};

export const sqlConsolePage: L = {
  en: {
    category: 'features',
    slug: 'sql-console',
    title: 'MySQL SQL Console — Scripts, History, Run | VloamDb',
    description:
      'Write and run MySQL SQL with highlighting, statement/selection/all run, scripts and folders, snippets, query history, and stop. macOS and Windows.',
    kicker: 'SQL CONSOLE',
    h1: 'MySQL SQL console with scripts and history',
    lead: 'Syntax highlighting, familiar shortcuts, scripts per database, and results under your statement—without a heavyweight IDE.',
    tags: ['mysql-client', 'sql-console', 'scripts', 'feature'],
    quickAnswer:
      'VloamDb’s MySQL SQL console runs the current statement, selection, or full script with history, snippets, and per-database folders—results stay under the statement without a heavy IDE.',
    keyPoints: [
      'Run statement / selection / whole script',
      'Searchable query history',
      'Per-database scripts and snippets',
      'JetBrains-like shortcuts you can remap',
    ],
    sections: [
      {
        heading: 'How to run MySQL SQL the way you mean',
        body: 'Run the current statement, the selection, or the whole script. Stop a long query when you need to. Gutter run stays one click away.',
        bullets: [
          'Query history you can search and reopen',
          'Per-database scripts and folders',
          'Built-in and custom SQL snippets',
          'Format, find/replace, and JetBrains-like keys',
        ],
      },
      {
        heading: 'Does it stay smooth on large SQL files?',
        body: 'Scroll and lint stay responsive on big scripts. Result tabs keep numbering past older limits. Errors show in a clear card you can copy.',
      },
      {
        heading: 'Try SQL after browsing free',
        body: 'Browse tables without signing in. Sign in when you need to run SQL or WHERE filters—that starts the 15-day trial on macOS and Windows.',
      },
    ],
    related: related('en', [R.grid, R.themes, R.search]),
  },
  zh: {
    category: 'features',
    slug: 'sql-console',
    title: 'MySQL SQL 控制台 — 脚本、历史、执行 | VloamDb',
    description:
      '写并执行 MySQL SQL：高亮、当前语句/选区/全部执行、脚本与文件夹、片段、查询历史与停止。支持 macOS / Windows 试用下载。',
    kicker: 'SQL 控制台',
    h1: 'MySQL SQL 控制台：脚本、历史与执行',
    lead: '语法高亮、熟悉快捷键、按库管理脚本，结果就在语句下方——不必开沉重 IDE。',
    tags: ['mysql-client', 'sql-console', 'scripts', 'feature'],
    quickAnswer:
      'VloamDb 的 MySQL SQL 控制台可执行当前语句/选区/整份脚本，带历史、片段与按库文件夹，结果留在语句下方，不必开沉重 IDE。',
    keyPoints: [
      '支持语句 / 选区 / 整脚本执行',
      '可搜索的查询历史',
      '按库管理脚本与片段',
      'JetBrains 风格快捷键可改',
    ],
    sections: [
      {
        heading: '怎样按意图执行 MySQL SQL',
        body: '执行当前语句、选区或整份脚本。长时间查询可停止。行槽执行仍在一键之遥。',
        bullets: [
          '可搜索、可重开的查询历史',
          '按库管理脚本与文件夹',
          '内置与自定义 SQL 片段',
          '格式化、查找替换、JetBrains 风格键位',
        ],
      },
      {
        heading: '大 SQL 文件会不会卡',
        body: '大脚本滚动与 lint 更稳。结果标签编号不再卡死。报错用独立卡片展示并可复制。',
      },
      {
        heading: '先免费浏览，再登录跑 SQL',
        body: '浏览表不必登录。需要执行 SQL 或 WHERE 时再登录——macOS / Windows 上开启 15 天试用。',
      },
    ],
    related: related('zh', [R.grid, R.themes, R.search]),
  },
};

export const resultsGridPage: L = {
  en: {
    category: 'features',
    slug: 'results-grid',
    title: 'MySQL Results Grid — WHERE, Cells, Full Value | VloamDb',
    description:
      'Browse MySQL results with a WHERE bar, time shortcuts, canvas grid, cell helpers, load full long values, and CSV/JSON export on macOS and Windows.',
    kicker: 'RESULTS',
    h1: 'MySQL results grid with WHERE bar and cell tools',
    lead: 'Filter with history, copy cells as SQL, inspect long values fully, and browse large result sets without the heavyweight feel.',
    tags: ['mysql-client', 'results-grid', 'where', 'feature'],
    quickAnswer:
      'VloamDb’s MySQL results grid adds a WHERE bar with history and time chips, header sort synced to ORDER BY, and cell tools to copy SQL or load full truncated values.',
    keyPoints: [
      'WHERE bar with history and time shortcuts',
      'Header sort writes into ORDER BY',
      'Copy cells as SQL / IN lists',
      'Load full long values when truncated',
    ],
    sections: [
      {
        heading: 'How to filter MySQL results without rewriting the query',
        body: 'Use the WHERE bar with column hints, WHERE history, and time chips (today, yesterday, last month, and more).',
        bullets: [
          'Paginated browse with a default page size you can set',
          'Show/hide columns; in-grid search with highlight',
          'Sort columns (header syncs with ORDER BY); canvas grid by default (or DOM)',
          'Multi-result tabs under one console',
        ],
      },
      {
        heading: 'Does header sort match the SQL you run?',
        body: 'Click column arrows to sort; the change writes into the visible ORDER BY. Multi-column lists keep secondary keys instead of wiping them.',
      },
      {
        heading: 'Cell and row actions for shipping fixes',
        body: 'Copy cells, build IN lists, filter by value, view row JSON, and copy INSERT / UPDATE / DELETE. Open cell details for raw text, JSON, or URL decode—and load the full value when it was truncated.',
      },
    ],
    related: related('en', [R.sql, R.io, R.search]),
  },
  zh: {
    category: 'features',
    slug: 'results-grid',
    title: 'MySQL 结果表格 — WHERE、单元格、完整值 | VloamDb',
    description:
      '浏览 MySQL 结果：WHERE 栏、时间快捷、Canvas 表格、单元格助手、加载完整长文本，以及 CSV/JSON 导出。支持 macOS / Windows。',
    kicker: '结果集',
    h1: 'MySQL 结果表格：WHERE 栏与单元格工具',
    lead: '用筛选历史过滤，把单元格复制为 SQL，查看完整长文本，大数据量也能轻快浏览。',
    tags: ['mysql-client', 'results-grid', 'where', 'feature'],
    quickAnswer:
      'VloamDb 的 MySQL 结果表格提供带历史与时间快捷的 WHERE 栏，表头排序与 ORDER BY 同步，并可复制 SQL 或加载被截断的完整值。',
    keyPoints: [
      'WHERE 栏含历史与时间快捷',
      '表头排序写入 ORDER BY',
      '单元格可复制为 SQL / IN',
      '可加载被截断的完整长文本',
    ],
    sections: [
      {
        heading: '怎样不改整段 SQL 也能筛 MySQL 结果',
        body: 'WHERE 栏支持字段提示、筛选历史，以及今天 / 昨天 / 近一月等时间快捷。',
        bullets: [
          '分页浏览，默认可改',
          '显示/隐藏列；表内搜索高亮',
          '列排序（表头与 ORDER BY 同步）；默认 Canvas 表格（也可 DOM）',
          '同一控制台下多结果标签',
        ],
      },
      {
        heading: '表头排序会不会和 SQL 对不上',
        body: '点列头箭头排序，会写进可见的 ORDER BY；多列排序时保留次要排序键，不会整段被覆盖。',
      },
      {
        heading: '单元格与行操作怎么帮你改数据',
        body: '复制单元格、拼 IN、按值筛选、查看行 JSON，以及复制 INSERT / UPDATE / DELETE。单元格详情支持原文、JSON、URL 解码，并可加载被截断的完整值。',
      },
    ],
    related: related('zh', [R.sql, R.io, R.search]),
  },
};

export const importExportPage: L = {
  en: {
    category: 'features',
    slug: 'import-export',
    title: 'MySQL Import Export & Charts | VloamDb',
    description:
      'Stream MySQL database SQL export/import with progress and cancel. Export query results to CSV/JSON. Chart small result sets. macOS and Windows.',
    kicker: 'IMPORT / EXPORT',
    h1: 'MySQL import, export, and result charts',
    lead: 'Export a database as SQL, import a dump with progress you can cancel, and ship query results as CSV or JSON. Optional charts for small sets.',
    tags: ['mysql-client', 'import-export', 'csv', 'feature'],
    quickAnswer:
      'VloamDb streams MySQL database SQL export/import with progress and cancel, exports query results to CSV/JSON, and can chart small result sets—while read-only connections block write imports.',
    keyPoints: [
      'Stream database SQL dump export/import',
      'Progress + cancel on long jobs',
      'CSV/JSON export for query results',
      'Read-only connections block write imports',
    ],
    sections: [
      {
        heading: 'How to export or import a MySQL database dump',
        body: 'Pick tables, stream the file, watch progress, cancel if needed. Read-only connections block import/export writes.',
      },
      {
        heading: 'When to export query results vs full dumps',
        body: 'Stream export the current result to CSV/JSON for sharing rows. Use database dumps when you need schema + data for another environment.',
      },
      {
        heading: 'Optional charts for small MySQL result sets',
        body: 'Build bar, line, or pie charts when a small result set is enough to see the shape—handy for quick checks, not BI dashboards.',
      },
    ],
    related: related('en', [R.grid, R.readonly, R.sql]),
  },
  zh: {
    category: 'features',
    slug: 'import-export',
    title: 'MySQL 导入导出与图表 — Mac/Windows | VloamDb',
    description:
      '流式导出/导入 MySQL 库 SQL，可看进度、可取消。查询结果导出 CSV/JSON。小结果集可做图表。支持 macOS / Windows 试用下载。',
    kicker: '导入导出',
    h1: 'MySQL 导入导出与结果图表',
    lead: '导出库为 SQL、带进度导入 dump（可取消），查询结果可导出 CSV/JSON。小结果集还可做图。',
    tags: ['mysql-client', 'import-export', 'csv', 'feature'],
    quickAnswer:
      'VloamDb 支持流式导入导出 MySQL 库 SQL（可看进度、可取消），查询结果可导出 CSV/JSON，小结果集可做图；只读连接会拦住写入类导入。',
    keyPoints: [
      '库级 SQL dump 流式导入导出',
      '长时间任务可看进度、可取消',
      '查询结果可导出 CSV/JSON',
      '只读连接拦住写入导入',
    ],
    sections: [
      {
        heading: '怎样导入或导出 MySQL 库 dump',
        body: '选择表、流式写出、看进度、需要时取消。只读连接会拦住写入类导入导出。',
      },
      {
        heading: '什么时候导出查询结果，什么时候整库 dump',
        body: '分享几行数据用 CSV/JSON；需要结构+数据到另一个环境时再用库级 dump。',
      },
      {
        heading: '小结果集可选图表',
        body: '结果集不大时，可做柱状 / 折线 / 饼图看趋势——适合快速核对，不是 BI 看板。',
      },
    ],
    related: related('zh', [R.grid, R.readonly, R.sql]),
  },
};

export const themesAndShortcutsPage: L = {
  en: {
    category: 'features',
    slug: 'themes-and-shortcuts',
    title: 'MySQL Client Themes Fonts & Shortcuts | VloamDb',
    description:
      'Light/dark themes, IDE palettes, UI and editor fonts, customizable JetBrains-style shortcuts, and en/zh-CN UI. VloamDb on macOS and Windows.',
    kicker: 'THEMES & SHORTCUTS',
    h1: 'MySQL client themes, fonts, and shortcuts',
    lead: 'Pick a theme and font that match your IDE. Remap shortcuts. Switch English or 中文. The client should fit your hands.',
    tags: ['mysql-client', 'themes', 'shortcuts', 'feature'],
    quickAnswer:
      'VloamDb lets you set light/dark themes, IDE-like palettes, UI/editor fonts, and remappable JetBrains-style shortcuts, plus English/中文 UI on macOS and Windows.',
    keyPoints: [
      'Light, dark, or follow system',
      'Separate UI and editor fonts',
      'Remap Double-Shift and run keys',
      'English / 中文 interface',
    ],
    sections: [
      {
        heading: 'How to make a MySQL client match your IDE look',
        body: 'Light, dark, or follow system. Palettes inspired by familiar IDEs. Separate UI font and editor/grid fonts.',
      },
      {
        heading: 'Which shortcuts can you remap?',
        body: 'JetBrains-like defaults for search and run—then remap editor and global keys in Settings. Welcome screen shows the ones you use most.',
      },
      {
        heading: 'Language and daily comfort',
        body: 'Switch English or 中文 without reinstalling. The goal is muscle memory from your editor—not learning a foreign DBA console.',
      },
    ],
    related: related('en', [R.search, R.sql, R.connections]),
  },
  zh: {
    category: 'features',
    slug: 'themes-and-shortcuts',
    title: 'MySQL 客户端主题、字体与快捷键设置 | VloamDb',
    description:
      '明暗主题、IDE 配色、界面与编辑器字体、可自定义的 JetBrains 风格快捷键，以及中英文界面。VloamDb 支持 macOS / Windows 试用下载。',
    kicker: '主题与快捷键',
    h1: 'MySQL 客户端主题、字体与快捷键',
    lead: '主题和字体贴近 IDE。快捷键可改。中英文可切换。客户端该贴合你的手感。',
    tags: ['mysql-client', 'themes', 'shortcuts', 'feature'],
    quickAnswer:
      'VloamDb 可设置明暗主题、IDE 风格配色、界面/编辑器字体，以及可改的 JetBrains 风格快捷键，并支持中英文界面。',
    keyPoints: [
      '浅色 / 深色 / 跟随系统',
      '界面与编辑器字体可分开',
      '双击 Shift 与执行键可改',
      '中英文界面可切换',
    ],
    sections: [
      {
        heading: '怎样让 MySQL 客户端长得像你的 IDE',
        body: '浅色、深色或跟随系统。熟悉的 IDE 配色。界面字体与编辑器 / 表格字体可分开设。',
      },
      {
        heading: '哪些快捷键能改',
        body: '默认贴近 JetBrains 的搜表与执行习惯——再在设置里改编辑器与全局键。欢迎页展示最常用的快捷键。',
      },
      {
        heading: '语言与日常手感',
        body: '中英文可切换，不必重装。目标是沿用编辑器肌肉记忆——不是学一套陌生的 DBA 控制台。',
      },
    ],
    related: related('zh', [R.search, R.sql, R.connections]),
  },
};
