import type { ContentPageData } from '../../shared/content/types';

type L = { en: ContentPageData; zh: ContentPageData };

export const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

export function clipPeerLinks(lang: 'en' | 'zh', exclude: string) {
  const labels: Record<string, { en: string; zh: string }> = {
    paste: { en: 'Paste app alternative', zh: 'Paste 替代' },
    ditto: { en: 'Ditto alternative', zh: 'Ditto 替代' },
    'system-clipboard': { en: 'vs system clipboard', zh: '对比系统剪贴板' },
    clipclip: { en: 'ClipClip alternative', zh: 'ClipClip 替代' },
    copyq: { en: 'CopyQ alternative', zh: 'CopyQ 替代' },
  };
  const prefix = lang === 'zh' ? '/zh/alternatives/' : '/alternatives/';
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `${prefix}${slug}/`,
    label: labels[slug]![lang],
  }));
}

export const clipclipPage: L = {
  en: {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'ClipClip Alternative — Clipboard Manager | VloamClip',
    description:
      'ClipClip alternative with modern search, paste queue, and macOS + Windows builds. VloamClip adds FTS5 history, favorites, and local-first storage.',
    kicker: 'CLIPCLIP ALTERNATIVE',
    h1: 'ClipClip alternative with queue paste and Mac support',
    lead: 'ClipClip is a Windows clipboard manager with folders and snippets. A ClipClip alternative like VloamClip adds full-text search, paste queue, and the same app on macOS—for teams that outgrow folder-only workflows.',
    sections: [
      {
        heading: 'ClipClip limits teams hit',
        body: 'Folder hierarchies help until you need full-text search across hundreds of clips or ordered paste into CRM fields.',
        bullets: [
          'Windows-only—no Mac build for mixed fleets',
          'Search is browse-heavy vs instant FTS',
          'No FIFO/LIFO paste queue for forms',
        ],
      },
      {
        heading: 'What VloamClip adds',
        body: 'Menu-bar app with History, Favorites, and Queue tabs. FTS5 search, drag-reorder queue, local storage by default.',
      },
    ],
    switchTriggers: [
      'You manage ClipClip folders but still lose clips overnight',
      'Support needs paste queue on Windows and Mac',
      'You want full-text search, not folder drilling',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Platforms', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organization', them: 'Folders', us: 'Search + favorites' },
      { label: 'Paste queue', them: 'Limited', us: 'FIFO/LIFO + reorder' },
      { label: 'Search', them: 'Browse/filter', us: 'FTS5 full-text' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip fits folder-centric Windows workflows. VloamClip is the ClipClip alternative when search, queue paste, and Mac parity matter.',
    sources: [
      { label: 'ClipClip — official site', href: 'https://clipclip.com/' },
      { label: 'VloamClip pricing (agent-readable)', href: 'https://vloam.com/pricing.md' },
    ],
    faq: [
      {
        q: 'Can I import ClipClip data?',
        a: 'Rebuild favorites from history search during the 15-day trial—no lock-in export is required to evaluate VloamClip.',
      },
      {
        q: 'Does VloamClip run on Mac as well as Windows?',
        a: 'Yes. ClipClip is Windows-only; VloamClip ships the same history, favorites, and paste-queue workflow on macOS and Windows.',
      },
      {
        q: 'Is there a paste queue like ordered multi-paste?',
        a: 'Yes. VloamClip’s Queue tab supports FIFO/LIFO paste, drag reorder, and paste-previous—built for forms and CRM fields.',
      },
      {
        q: 'How much does VloamClip cost?',
        a: 'Sign in for a 15-day full-app trial ($0), then a one-time $5.99 unlock. Structured tiers: https://vloam.com/pricing.md',
      },
    ],
    peerLinks: clipPeerLinks('en', 'clipclip'),
    related: [
      { href: '/clip/features/paste-queue/', label: 'Paste queue' },
      { href: '/clip/articles/clipboard-manager-windows/', label: 'Windows clipboard guide' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'ClipClip 替代 — 剪贴板管理器 Mac/Windows | VloamClip',
    description:
      'ClipClip 替代方案：现代剪贴板管理器，FTS5 全文搜索、粘贴队列与收藏，macOS / Windows 双平台本地存储，支持免费试用下载。',
    kicker: 'CLIPCLIP 替代',
    h1: 'ClipClip 替代：带粘贴队列与 Mac 版的剪贴板管理器',
    lead: 'ClipClip 是 Windows 剪贴板管理器，靠文件夹管理片段。VloamClip 作为 ClipClip 替代提供全文搜索、粘贴队列，并在 macOS 提供同一套剪贴板管理器体验。',
    sections: [
      {
        heading: 'ClipClip 的瓶颈',
        body: '文件夹适合分类，但上百条片段时仍需全文搜索与按序粘贴。',
        bullets: ['仅 Windows，混用 Mac 无原生客户端', '搜索偏浏览', '缺少 FIFO/LIFO 粘贴队列'],
      },
      {
        heading: 'VloamClip 补什么',
        body: '菜单栏三标签：历史、收藏、队列。FTS5 搜索、拖拽排序队列、默认本地存储。',
      },
    ],
    switchTriggers: [
      '文件夹很多仍找不到昨晚复制的 ID',
      '客服要在 Windows 和 Mac 上按序粘贴',
      '需要全文搜索而非层层点文件夹',
    ],
    comparisonHeading: 'ClipClip 与 VloamClip 对比',
    comparison: [
      { label: '平台', them: 'Windows', us: 'macOS + Windows' },
      { label: '整理', them: '文件夹', us: '搜索 + 收藏' },
      { label: '粘贴队列', them: '弱', us: 'FIFO/LIFO + 排序' },
      { label: '搜索', them: '浏览/筛选', us: 'FTS5 全文' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Windows 文件夹流继续 ClipClip；要搜索、队列与 Mac 同构，选 VloamClip 这类剪贴板管理器替代。',
    sources: [
      { label: 'ClipClip 官网', href: 'https://clipclip.com/' },
      { label: 'VloamClip 定价（机器可读）', href: 'https://vloam.com/pricing.md' },
    ],
    faq: [
      { q: '能导入 ClipClip 吗？', a: '试用 15 天内可从历史搜索重建收藏，评估产品无需导出锁定。' },
      {
        q: 'Mac 和 Windows 都有吗？',
        a: '有。ClipClip 仅 Windows；VloamClip 在 macOS / Windows 提供同一套历史、收藏与粘贴队列。',
      },
      {
        q: '有按序粘贴队列吗？',
        a: '有。队列页支持 FIFO/LIFO、拖拽排序与粘贴上一项，适合表单与 CRM 字段。',
      },
      {
        q: '怎么收费？',
        a: '登录后全功能试用 15 天（$0），之后一次性解锁 $5.99。结构化定价：https://vloam.com/pricing.md',
      },
    ],
    peerLinks: clipPeerLinks('zh', 'clipclip'),
    related: [
      { href: '/zh/clip/features/paste-queue/', label: '粘贴队列' },
      { href: '/zh/clip/articles/clipboard-manager-windows/', label: 'Windows 剪贴板指南' },
    ],
  },
};

export const copyqPage: L = {
  en: {
    category: 'alternatives',
    slug: 'copyq',
    title: 'CopyQ Alternative — Modern Clipboard Manager | VloamClip',
    description:
      'CopyQ alternative for power users who want searchable history, paste queue, and a maintained UI on macOS and Windows—not just scriptable tabs.',
    kicker: 'COPYQ ALTERNATIVE',
    h1: 'CopyQ alternative when scripts are not the whole story',
    lead: 'CopyQ is a scriptable clipboard manager for power users. A CopyQ alternative like VloamClip trades endless tabs for FTS search, paste queue, and a menu-bar UI your whole team can adopt—not only the person who writes Lua.',
    sections: [
      {
        heading: 'CopyQ strengths and gaps',
        body: 'Tabs, commands, and automation are powerful—but onboarding support staff or designers onto CopyQ takes work.',
        bullets: [
          'Steep learning curve for non-scripting users',
          'UI feels utilitarian on modern macOS/Windows',
          'Queue paste requires custom setup',
        ],
      },
      {
        heading: 'VloamClip for teams',
        body: 'History search, favorites by frequency, paste queue out of the box—local-first, trial then one-time unlock.',
      },
    ],
    switchTriggers: [
      'Only one engineer understands your CopyQ scripts',
      'You need queue paste without writing config files',
      'Mac and Windows users should share one clipboard tool',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Setup', them: 'Scriptable tabs', us: 'Ready-made queue + search' },
      { label: 'Learning curve', them: 'High', us: 'Low for daily paste' },
      { label: 'Platforms', them: 'Linux + Windows + macOS', us: 'macOS + Windows native' },
      { label: 'Pricing', them: 'Free OSS', us: 'Trial + one-time unlock' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Keep CopyQ if automation is the product. VloamClip is the CopyQ alternative when the whole team needs clipboard history search today.',
    sources: [
      { label: 'CopyQ — official docs', href: 'https://hluk.github.io/CopyQ/' },
      { label: 'CopyQ — GitHub', href: 'https://github.com/hluk/CopyQ' },
    ],
    faq: [
      {
        q: 'Does VloamClip support CopyQ-style scripting?',
        a: 'No—it focuses on search, queue, and favorites—not custom command tabs or Lua automation.',
      },
      {
        q: 'Who is VloamClip for if CopyQ is free?',
        a: 'Teams that need a ready-made paste queue and FTS5 history without maintaining scripts—support, QA, and mixed Mac/Windows seats.',
      },
      {
        q: 'Does VloamClip run on Linux like CopyQ?',
        a: 'No. VloamClip targets macOS and Windows native builds. Keep CopyQ if Linux or deep scripting is required.',
      },
      {
        q: 'How do I try VloamClip?',
        a: 'Download from the homepage, sign in for a 15-day full trial, then unlock with a one-time $5.99 purchase if it fits.',
      },
    ],
    peerLinks: clipPeerLinks('en', 'copyq'),
    related: [
      { href: '/clip/features/clipboard-history/', label: 'Clipboard history search' },
      { href: '/clip/alternatives/ditto/', label: 'Ditto alternative' },
    ],
  },
  zh: {
    category: 'alternatives',
    slug: 'copyq',
    title: 'CopyQ 替代 — 现代剪贴板管理器 | VloamClip',
    description:
      'CopyQ 替代：可搜索剪贴板历史、粘贴队列与现代菜单栏界面，macOS / Windows 剪贴板管理器，本地存储优先，支持免费试用下载。',
    kicker: 'COPYQ 替代',
    h1: 'CopyQ 替代：不只靠脚本的剪贴板管理器',
    lead: 'CopyQ 是可脚本化的开源剪贴板管理器。VloamClip 作为 CopyQ 替代，用全文搜索与粘贴队列让全团队上手，而不只是会写脚本的那位同事。',
    sections: [
      {
        heading: 'CopyQ 长短板',
        body: '标签页与命令很强，但客服、设计同事难以上手。',
        bullets: ['非技术同事学习成本高', '界面偏工具化', '队列粘贴需自行配置'],
      },
      {
        heading: '面向团队的 VloamClip',
        body: '历史搜索、按频率收藏、开箱粘贴队列——本地优先，试用后一次性解锁。',
      },
    ],
    switchTriggers: [
      '只有一位工程师懂 CopyQ 脚本',
      '想要队列粘贴但不写配置文件',
      'Mac / Windows 要统一剪贴板工具',
    ],
    comparisonHeading: 'CopyQ 与 VloamClip 对比',
    comparison: [
      { label: '配置', them: '可脚本化标签', us: '内置队列 + 搜索' },
      { label: '上手', them: '陡峭', us: '日常粘贴即会' },
      { label: '平台', them: 'Linux + Windows + macOS', us: 'macOS + Windows 原生' },
      { label: '付费', them: '开源免费', us: '试用 + 一次性解锁' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      '自动化是核心就留 CopyQ；要全团队今天就能搜历史、排队粘贴，选 VloamClip。',
    sources: [
      { label: 'CopyQ 文档', href: 'https://hluk.github.io/CopyQ/' },
      { label: 'CopyQ（GitHub）', href: 'https://github.com/hluk/CopyQ' },
    ],
    faq: [
      { q: '支持 CopyQ 那种脚本吗？', a: '不支持，专注搜索、队列与收藏，而非自定义命令标签或 Lua 自动化。' },
      {
        q: 'CopyQ 免费，为何还要 VloamClip？',
        a: '适合需要开箱粘贴队列与 FTS5 历史、又不想维护脚本的团队——客服、QA、Mac/Windows 混用座位。',
      },
      {
        q: '像 CopyQ 一样支持 Linux 吗？',
        a: '不支持。VloamClip 面向 macOS / Windows 原生客户端；需要 Linux 或深度脚本请继续用 CopyQ。',
      },
      {
        q: '如何试用？',
        a: '首页下载后登录可全功能试用 15 天；合适再以一次性 $5.99 解锁。',
      },
    ],
    peerLinks: clipPeerLinks('zh', 'copyq'),
    related: [
      { href: '/zh/clip/features/clipboard-history/', label: '历史搜索' },
      { href: '/zh/clip/alternatives/ditto/', label: 'Ditto 替代' },
    ],
  },
};
