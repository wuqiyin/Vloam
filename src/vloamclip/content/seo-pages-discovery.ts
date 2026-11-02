import type { ContentPageData } from '../../shared/content/types';
import { clipPeerLinks } from './seo-pages-competitors-clip';

type L = { en: ContentPageData; zh: ContentPageData };

export const pasteAppPage: L = {
  en: {
    category: 'alternatives',
    slug: 'paste',
    title: 'Paste Alternative — Mac & Windows Clipboard | VloamClip',
    description:
      'Looking for a Paste app alternative? VloamClip adds searchable history, favorites, paste queue, and local storage—with a trial and one-time unlock on Mac and Windows.',
    kicker: 'PASTE APP ALTERNATIVE',
    h1: 'Paste subscription adds up? Try a queue + history client.',
    lead: 'Paste popularized clipboard history on Mac. VloamClip covers history, favorites, and ordered paste—with a Windows build and local-first storage.',
    sections: [
      {
        heading: 'What Paste users still need',
        body: 'Paste already offers Paste Stack for ordered paste on Mac/iOS. VloamClip differentiates with a dedicated FIFO/LIFO queue tab, drag reorder, paste-previous, FTS5 history, and the same workflow on Windows.',
        bullets: [
          'Dedicated queue tab with FIFO/LIFO + drag reorder',
          'Windows parity—not Mac/iOS only',
          'Local-first storage by default',
        ],
      },
      {
        heading: 'Pricing difference',
        body: 'Paste is subscription-first. VloamClip offers a 15-day full trial after sign-in, then a one-time unlock—not a recurring seat fee.',
      },
      {
        heading: 'Windows and mixed teams',
        body: 'Paste is Mac-centric. VloamClip ships the same history + queue workflow on Windows 10/11—useful when support or ops runs both OSes.',
      },
    ],
    switchTriggers: [
      'Paste renewal is hard to justify for a single-seat dev machine',
      'You need paste queue and Windows builds, not just iCloud sync',
      'Sensitive clips should stay local—not another cloud sync surface',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Platforms', them: 'Mac-first', us: 'macOS + Windows' },
      { label: 'Paste queue', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + reorder' },
      { label: 'History search', them: 'Yes', us: 'FTS5 full-text' },
      { label: 'Pricing', them: 'Subscription', us: 'Trial + one-time unlock' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste set the category on Mac. VloamClip adds queue paste, Windows parity, and local-first storage—with pay-once pricing after a trial.',
    sources: [
      { label: 'Paste — official site', href: 'https://pasteapp.io/' },
      { label: 'Paste — Paste Stack help', href: 'https://pasteapp.io/help/using-paste-stack' },
      { label: 'VloamClip pricing (agent-readable)', href: 'https://vloam.com/pricing.md' },
    ],
    faq: [
      {
        q: 'Does VloamClip sync through iCloud like Paste?',
        a: 'No—VloamClip is local-first. That keeps sensitive clips off a cloud sync you did not configure.',
      },
      {
        q: 'Can I import Paste snippets?',
        a: 'Copy favorites manually or rebuild from history search—there is no vendor lock-in export required for a trial.',
      },
      {
        q: 'Is there a Windows build?',
        a: 'Yes—same menu-bar workflow on Windows 10/11 with Alt+C (customizable).',
      },
    ],
    peerLinks: clipPeerLinks('en', 'paste'),
    related: [
      { href: '/clip/alternatives/system-clipboard/', label: 'vs system clipboard' },
      { href: '/clip/features/paste-queue/', label: 'Paste queue' },
      { href: '/clip/features/favorites/', label: 'Favorites' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'paste',
    title: 'Paste 剪贴板应用替代 — Mac/Windows | VloamClip',
    description:
      '在找 Paste 替代？VloamClip 提供可搜索历史、收藏、粘贴队列与本地存储，支持 macOS / Windows 试用与一次性解锁。',
    kicker: 'PASTE 替代',
    h1: 'Paste 订阅太贵？试试带队列的历史客户端。',
    lead: 'Paste 带火了 Mac 剪贴板历史。VloamClip 覆盖历史、收藏、按序粘贴，并提供 Windows 版与本地优先存储。',
    sections: [
      {
        heading: 'Paste 用户还要什么',
        body: 'Paste 在 Mac/iOS 上已有 Paste Stack 按序粘贴。VloamClip 的差异在于独立 FIFO/LIFO 队列页、拖拽排序、粘贴上一项、FTS5 历史，以及 Windows 同构体验。',
        bullets: ['独立队列页：FIFO/LIFO + 拖拽排序', 'Windows 同构，不只限 Mac/iOS', '默认本地优先存储'],
      },
      {
        heading: '付费差异',
        body: 'Paste 以订阅为主。VloamClip 登录后可试用 15 天，认可后一次性付费解锁。',
      },
      {
        heading: 'Windows 与混合团队',
        body: 'Paste 偏 Mac。VloamClip 在 Windows 10/11 提供同一套历史 + 队列，适合客服/运维混用系统。',
      },
    ],
    switchTriggers: [
      'Paste 续费对单人开发机不值当',
      '需要粘贴队列和 Windows 版，而不只是 iCloud 同步',
      '敏感片段应留本机，不想多一条云同步面',
    ],
    comparisonHeading: 'Paste 与 VloamClip 对比',
    comparison: [
      { label: '平台', them: '偏 Mac', us: 'macOS + Windows' },
      { label: '粘贴队列', them: 'Paste Stack（Mac/iOS）', us: 'FIFO/LIFO + 排序' },
      { label: '历史搜索', them: '有', us: 'FTS5 全文' },
      { label: '付费', them: '订阅', us: '试用 + 一次性解锁' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste 定义了 Mac 上的品类；VloamClip 补上队列粘贴、Windows 同构体验与本地优先，试用后可一次性解锁。',
    sources: [
      { label: 'Paste 官网', href: 'https://pasteapp.io/' },
      { label: 'Paste Stack 帮助', href: 'https://pasteapp.io/help/using-paste-stack' },
      { label: 'VloamClip 定价（机器可读）', href: 'https://vloam.com/pricing.md' },
    ],
    faq: [
      {
        q: '能像 Paste 一样 iCloud 同步吗？',
        a: '不能，VloamClip 刻意本地优先，避免敏感内容进入未配置的云端同步。',
      },
      { q: '能导入 Paste 片段吗？', a: '可手动复制常用项，或从历史搜索重建——试用无需迁移锁。' },
      { q: '有 Windows 版吗？', a: '有，Windows 10/11 同样支持菜单栏/快捷键唤起。' },
    ],
    peerLinks: clipPeerLinks('zh', 'paste'),
    related: [
      { href: '/zh/clip/alternatives/system-clipboard/', label: '对比系统剪贴板' },
      { href: '/zh/clip/features/paste-queue/', label: '粘贴队列' },
      { href: '/zh/clip/features/favorites/', label: '常用收藏' },
    ],
  },
};

export const dittoPage: L = {
  en: {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Ditto Alternative — Windows Clipboard Manager',
    description:
      'Ditto fan looking for a maintained UI? VloamClip is a native clipboard manager for Windows 10/11 with history search, queue paste, and favorites.',
    kicker: 'DITTO ALTERNATIVE',
    h1: 'Outgrew Ditto on Windows?',
    lead: 'Ditto is a classic tray utility. VloamClip adds modern search, favorites, paste queue, and a Mac build if you switch machines.',
    sections: [
      {
        heading: 'Why teams move off Ditto',
        body: 'Legacy UI, limited search, and no Mac counterpart when the team mixes OSes.',
        bullets: [
          'Scrolling lists do not scale to hundreds of clips',
          'No drag-reorder paste queue for forms',
          'Mixed Mac/Windows teams need one workflow',
        ],
      },
      {
        heading: 'What VloamClip adds',
        body: 'FTS5 history, drag-reorder paste queue, favorites by frequency—same app on macOS and Windows.',
        bullets: [
          'Full-text search across days of history',
          'FIFO/LIFO queue with “next” highlight',
          'Menu-bar app with pin and preview',
        ],
      },
    ],
    switchTriggers: [
      'Ditto search cannot find yesterday’s ticket ID quickly',
      'You paste five fields in order and Ditto has no queue',
      'Your team also uses Macs and wants the same tool',
    ],
    comparisonHeading: 'Ditto vs VloamClip on Windows',
    comparison: [
      { label: 'UI era', them: 'Classic tray utility', us: 'Modern menu-bar app' },
      { label: 'Search', them: 'Yes (built-in search)', us: 'FTS5 full-text' },
      { label: 'Paste queue', them: 'No', us: 'FIFO/LIFO + reorder' },
      { label: 'Cross-platform', them: 'Windows only', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto is free and familiar. VloamClip is for when search, queue paste, and a Mac build matter more than nostalgia.',
    sources: [
      { label: 'Ditto — clipboard manager (GitHub)', href: 'https://github.com/sabrogden/Ditto' },
      {
        label: 'Microsoft — Clipboard history in Windows',
        href: 'https://support.microsoft.com/windows/clipboard-in-windows-c436501e-985d-1c8d-97ea-fe46ddf719c1',
      },
    ],
    faq: [
      {
        q: 'Is VloamClip free like Ditto?',
        a: 'Sign in for a 15-day full trial, then a one-time unlock—paid once instead of maintaining a legacy UI yourself.',
      },
      {
        q: 'Can I keep Ditto shortcuts?',
        a: 'VloamClip remaps open-panel and queue paste; you can disable Win+V takeover if needed.',
      },
    ],
    peerLinks: clipPeerLinks('en', 'ditto'),
    related: [
      { href: '/clip/articles/clipboard-manager-windows/', label: 'Windows clipboard manager guide' },
      { href: '/clip/features/clipboard-history/', label: 'History search' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Ditto 替代 — Windows 现代剪贴板管理器 | VloamClip',
    description:
      '用过 Ditto 想换更好用的界面？VloamClip 是 Windows 10/11 原生剪贴板管理器：历史搜索、粘贴队列、常用收藏与试用下载。',
    kicker: 'DITTO 替代',
    h1: 'Windows 上 Ditto 不够用了？',
    lead: 'Ditto 是经典托盘工具。VloamClip 提供现代搜索、收藏、粘贴队列，Mac 上也能用同一套。',
    sections: [
      {
        heading: '为什么换',
        body: '界面老旧、搜索弱、团队混用 Mac 时没有对应客户端。',
        bullets: ['历史一长就只能滚列表', '填表按序粘贴没有队列', 'Mac / Windows 无法统一工具链'],
      },
      {
        heading: 'VloamClip 补什么',
        body: 'FTS5 历史、可拖拽粘贴队列、按频率排序的常用项——双平台同一应用。',
        bullets: ['全文搜索几天内的复制', 'FIFO/LIFO 队列与高亮下一条', '菜单栏应用 + 预览'],
      },
    ],
    switchTriggers: [
      'Ditto 搜不到昨天的工单号',
      '要按顺序贴五条内容，Ditto 没有队列',
      '团队也用 Mac，希望同一套工具',
    ],
    comparisonHeading: 'Windows 上 Ditto 与 VloamClip',
    comparison: [
      { label: '界面', them: '经典托盘工具', us: '现代菜单栏应用' },
      { label: '搜索', them: '有（内置搜索）', us: 'FTS5 全文' },
      { label: '粘贴队列', them: '无', us: 'FIFO/LIFO + 排序' },
      { label: '跨平台', them: '仅 Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto 免费且熟悉；当你需要搜索、队列粘贴和 Mac 同构体验，VloamClip 更值得试一周。',
    sources: [
      { label: 'Ditto（GitHub）', href: 'https://github.com/sabrogden/Ditto' },
      {
        label: 'Microsoft — Windows 剪贴板历史记录',
        href: 'https://support.microsoft.com/zh-cn/windows/clipboard-in-windows-c436501e-985d-1c8d-97ea-fe46ddf719c1',
      },
    ],
    faq: [
      { q: '像 Ditto 一样免费吗？', a: '登录后可试用 15 天，认可后一次性解锁——为现代 UI 和队列能力付费。' },
      { q: '快捷键能改吗？', a: '可自定义唤起面板与队列粘贴，Windows 上可选接管 Win+V。' },
    ],
    peerLinks: clipPeerLinks('zh', 'ditto'),
    related: [
      { href: '/zh/clip/articles/clipboard-manager-windows/', label: 'Windows 剪贴板指南' },
      { href: '/zh/clip/features/clipboard-history/', label: '历史搜索' },
    ],
  },
};

export const clipboardWindowsGuide: L = {
  en: {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Windows Clipboard Manager Guide 2026: Beyond Win+V',
    description:
      'Compare Ditto, ClipClip, and modern apps. What matters on Windows: history search, paste queue, privacy, and keyboard workflow. Includes VloamClip.',
    kicker: 'WINDOWS GUIDE',
    h1: 'Windows clipboard manager: pick beyond Win+V',
    lead: 'You copy all day—links, IDs, boilerplate. The OS keeps one item. You need search, queue paste, and local storage.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-10-01',
    author: 'VloamClip product team',
    authorHref: '/about/',
    readingMinutes: 8,
    definition:
      'A Windows clipboard manager extends Win+V with deeper search, paste queue, and privacy controls. Look past a short scrolling list if you copy all day across support macros, SQL, and forms.',
    howTo: {
      name: 'How to choose a clipboard manager on Windows',
      description: 'Compare Win+V limits with searchable history, paste queue, and local-first defaults.',
      steps: [
        {
          name: 'Start from Win+V',
          text: 'Use built-in history first, then note gaps in search depth and ordered multi-paste.',
        },
        {
          name: 'Require must-haves',
          text: 'Full-text search, optional paste queue, and no forced cloud sync for work clips.',
        },
        {
          name: 'Test with real clips',
          text: 'Paste support macros or SQL for a week; confirm elevated windows and shortcuts.',
        },
      ],
    },
    sources: [
      {
        label: 'Microsoft — Clipboard history in Windows',
        href: 'https://support.microsoft.com/windows/clipboard-in-windows-c436501e-985d-1c8d-97ea-fe46ddf719c1',
      },
      {
        label: 'Microsoft Learn — Clipboard API',
        href: 'https://learn.microsoft.com/en-us/windows/win32/dataxchg/clipboard',
      },
      { label: 'Ditto — clipboard manager (GitHub)', href: 'https://github.com/sabrogden/Ditto' },
      { label: 'CopyQ — advanced clipboard manager (GitHub)', href: 'https://github.com/hluk/CopyQ' },
      {
        label: 'Stack Overflow — Windows clipboard',
        href: 'https://stackoverflow.com/questions/tagged/clipboard+windows',
      },
      {
        label: 'Reddit — r/software clipboard managers',
        href: 'https://www.reddit.com/r/software/',
      },
    ],
    sections: [
      {
        heading: 'Know Win+V limits first',
        body: 'Windows 10/11 clipboard history (Win+V) keeps a short list (commonly capped around 25 items), can clear on restart unless items are pinned, and may sync through a Microsoft account if you enable cloud clipboard. It is useful—and still missing deep full-text search, a paste queue for forms, and Mac parity for mixed teams.',
        bullets: [
          'Short history list vs searchable archive',
          'Pins help, but ordered multi-paste is still manual',
          'Cloud sync is optional—and not always wanted for work tokens',
        ],
      },
      {
        heading: 'Must-have features',
        body: 'Skip toys that only store ten items. For all-day copy work, require full-text search, an optional paste queue, and clear privacy defaults.',
        bullets: [
          'Searchable history (not just a scrolling list)',
          'Paste queue for repetitive form / CRM work',
          'No forced cloud sync for work clips',
        ],
      },
      {
        heading: 'Windows shortlist (2026)',
        body: 'Compare honestly: free classics remain strong, but UI and queue workflows differ. Verify each project’s maintenance status before you standardize a team on it.',
        bullets: [
          'Ditto — free classic tray utility with solid search; Windows-only',
          'ClipClip — folders/snippets oriented; browse-heavy for large histories',
          'CopyQ — scriptable; also runs on Linux; steeper learning curve',
          'Built-in Win+V — enough for light recovery; weak for queue paste',
          'VloamClip — FTS5 history, FIFO/LIFO queue, favorites, Windows + macOS trial',
        ],
      },
      {
        heading: 'Evaluate with your real clips',
        body: 'Spend a week on support macros, SQL, or ticket replies. Confirm elevated windows, custom shortcuts, and that sensitive clips stay local. VloamClip runs on Windows 10/11 with a 15-day full trial after sign-in.',
      },
    ],
    related: [
      { href: '/clip/articles/clipboard-beyond-system/', label: 'When the system clipboard is not enough' },
      { href: '/clip/articles/clipboard-manager-mac/', label: 'Mac clipboard guide' },
      { href: '/clip/changelog/', label: 'Release notes' },
    ],
  },
  zh: {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: '2026 Windows 剪贴板管理器怎么选：超越 Win+V | VloamClip',
    description:
      '对比 Ditto、ClipClip 与现代客户端。Windows 上看历史搜索、粘贴队列、隐私与快捷键。含 VloamClip 试用与下载。',
    kicker: 'WINDOWS 指南',
    h1: 'Windows 剪贴板管理器：超越 Win+V 怎么选',
    lead: '每天复制链接、ID、话术——系统只留一条。你需要搜索、队列粘贴和本地存储。',
    publishedDate: '2026-08-24',
    updatedDate: '2026-10-01',
    author: 'VloamClip 产品团队',
    authorHref: '/zh/about/',
    readingMinutes: 6,
    definition:
      'Windows 剪贴板管理器在 Win+V 之上补齐更深搜索、粘贴队列与隐私控制。若你全天复制客服话术、SQL 与表单字段，不要只满足于短历史列表。',
    howTo: {
      name: '如何在 Windows 上选择剪贴板管理器',
      description: '从 Win+V 的局限出发，核对全文搜索、粘贴队列与本地优先默认。',
      steps: [
        { name: '先用 Win+V', text: '用系统历史作基线，记下搜索深度与按序多贴的缺口。' },
        { name: '列出必备项', text: '全文搜索、可选粘贴队列、工作片段不强制上云。' },
        { name: '用真实内容试', text: '用客服话术或 SQL 试一周，并确认管理员窗口与快捷键。' },
      ],
    },
    sources: [
      {
        label: 'Microsoft — Windows 剪贴板历史记录',
        href: 'https://support.microsoft.com/zh-cn/windows/clipboard-in-windows-c436501e-985d-1c8d-97ea-fe46ddf719c1',
      },
      {
        label: 'Microsoft Learn — Clipboard API',
        href: 'https://learn.microsoft.com/zh-cn/windows/win32/dataxchg/clipboard',
      },
      { label: 'Ditto（GitHub）', href: 'https://github.com/sabrogden/Ditto' },
      { label: 'CopyQ（GitHub）', href: 'https://github.com/hluk/CopyQ' },
      {
        label: 'Stack Overflow — Windows clipboard',
        href: 'https://stackoverflow.com/questions/tagged/clipboard+windows',
      },
      {
        label: 'Reddit — r/software',
        href: 'https://www.reddit.com/r/software/',
      },
    ],
    sections: [
      {
        heading: '先认清 Win+V 的边界',
        body: 'Win+V 历史通常较短（常见约 25 条）、重启可能清空（除非固定），若开启云剪贴板还会经 Microsoft 账户同步。它能救急，但仍缺深度全文搜索、表单按序粘贴队列，以及 Mac 同构客户端。',
        bullets: ['短列表 ≠ 可搜索长历史', '固定项有用，但连贴仍靠手工', '工作令牌未必适合云同步'],
      },
      {
        heading: '必备能力',
        body: '别选只能存十条的工具。全天复制场景要全文搜索、可选队列、清晰的隐私默认。',
        bullets: ['可搜索的历史', '重复填表用的粘贴队列', '工作片段不强制上云'],
      },
      {
        heading: 'Windows 短名单（2026）',
        body: '免费经典仍强，但界面与队列能力差很多；团队选型前先看维护状态。',
        bullets: [
          'Ditto — 免费经典托盘工具，搜索可用；仅 Windows',
          'ClipClip — 偏文件夹/片段，大体量历史偏浏览',
          'CopyQ — 可脚本化，也支持 Linux，学习成本高',
          '系统 Win+V — 轻度恢复够用，队列粘贴弱',
          'VloamClip — FTS5 历史、FIFO/LIFO 队列、常用收藏，Windows+macOS 试用',
        ],
      },
      {
        heading: '用真实内容试一周',
        body: '用客服话术或 SQL 片段试。确认管理员窗口、快捷键，以及敏感内容是否留本地。VloamClip 支持 Windows 10/11 登录后 15 天全功能试用。',
      },
    ],
    related: [
      { href: '/zh/clip/articles/clipboard-beyond-system/', label: '系统剪贴板不够用怎么办' },
      { href: '/zh/clip/articles/clipboard-manager-mac/', label: 'Mac 剪贴板指南' },
      { href: '/zh/clip/changelog/', label: '版本更新记录' },
    ],
  },
};
