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
  queue: { slug: 'paste-queue', en: 'Paste queue', zh: '粘贴队列' },
  history: { slug: 'clipboard-history', en: 'Clipboard history', zh: '剪贴板历史' },
  favorites: { slug: 'favorites', en: 'Favorites', zh: '常用收藏' },
  shortcuts: { slug: 'shortcuts', en: 'Shortcuts & plain paste', zh: '快捷键与纯文本粘贴' },
  preview: { slug: 'content-preview', en: 'Content preview', zh: '内容预览' },
  privacy: { slug: 'privacy', en: 'Privacy & exclusions', zh: '隐私与排除' },
  tray: { slug: 'tray-and-window', en: 'Tray & keep front', zh: '托盘与保持前置' },
} as const;

export const pasteQueuePage: L = {
  en: {
    category: 'features',
    slug: 'paste-queue',
    title: 'Paste Queue — Copy Many, Paste in Order | VloamClip',
    description:
      'Build a paste queue on macOS and Windows: auto-enqueue on copy, FIFO or LIFO, drag reorder, ⌘V/Ctrl+V pastes next, paste previous, and auto-exit when empty.',
    kicker: 'PASTE QUEUE',
    h1: 'Copy in bulk. Paste in order.',
    lead: 'Turn on queue mode and every copy joins the stack. In the target app, press ⌘V / Ctrl+V again and again. Or paste the last item once more without changing the queue.',
    definition:
      'A paste queue is an ordered list of clipboard items you copy first, then paste one-by-one with the normal paste shortcut. VloamClip’s paste queue supports FIFO or LIFO, drag reorder, paste previous, and auto-exit when empty—on macOS and Windows.',
    howTo: {
      name: 'How to paste in order with VloamClip Paste Queue',
      description:
        'Queue multiple copies, then paste them sequentially into any app with ⌘V or Ctrl+V.',
      steps: [
        {
          name: 'Turn on queue mode',
          text: 'Open VloamClip and enable Paste Queue so new copies join the queue automatically.',
        },
        {
          name: 'Copy items in sequence',
          text: 'Copy each clip you need (URL, token, JSON, reply text). Optional dedupe skips back-to-back duplicates.',
        },
        {
          name: 'Paste in the target app',
          text: 'Focus the destination field and press ⌘V / Ctrl+V repeatedly. Each press pastes the next queued item.',
        },
        {
          name: 'Reorder or paste previous if needed',
          text: 'Drag to reorder before pasting. Use Paste previous to paste the last queue item again without advancing.',
        },
        {
          name: 'Finish when empty',
          text: 'When the queue is empty, VloamClip leaves queue mode so normal paste returns.',
        },
      ],
    },
    sections: [
      {
        heading: 'Built for repetitive paste work',
        body: 'Support replies, spreadsheets, and checklists share one pattern. Gather snippets, then paste them in order—without jumping back to the source.',
        bullets: [
          'FIFO or LIFO paste order',
          'Copies join the queue while queue mode is on',
          'Drag to reorder; drop on trash to remove',
          '“Next” highlight plus a footer hint for ⌘V / Ctrl+V',
        ],
      },
      {
        heading: 'Queue paste that respects the keyboard',
        body: 'While the queue has items, the system paste shortcut pastes the next one. When the queue is empty, VloamClip leaves queue mode so you do not paste the last clip by accident.',
        bullets: [
          'Skip back-to-back duplicate copies (optional)',
          'A small toast near the cursor shows index + preview',
          'Paste previous (⌥⇧V / Ctrl+Shift+B) pastes the last queue item again',
          'Add from History via right-click or →',
        ],
      },
    ],
    faq: [
      {
        q: 'Does queue mode replace normal paste?',
        a: 'Only while the queue is on and not empty. After the last item, normal paste comes back.',
      },
      {
        q: 'Can I paste the same queue item twice?',
        a: 'Yes. Use Paste previous to paste the last queue item again without taking the next one.',
      },
    ],
    related: related('en', [R.history, R.favorites, R.shortcuts, R.preview]),
  },
  zh: {
    category: 'features',
    slug: 'paste-queue',
    title: '粘贴队列功能 — 批量复制、按序粘贴 | VloamClip',
    description:
      '在 macOS / Windows 建立粘贴队列：复制自动入队、FIFO/LIFO、拖拽排序、⌘V/Ctrl+V 贴下一项、粘贴上一项，贴完自动退出队列。',
    kicker: '粘贴队列',
    h1: '批量复制，按序粘贴。',
    lead: '开启队列后，复制内容自动入队。到目标应用连按 ⌘V / Ctrl+V 依次输出。也可再贴上一项，队列本身不变。',
    definition:
      '粘贴队列是先按顺序收集多条剪贴内容，再在目标应用里用系统粘贴快捷键逐条输出的能力。VloamClip 支持 FIFO/LIFO、拖拽排序、粘贴上一项，以及贴空后自动退出，覆盖 macOS 与 Windows。',
    howTo: {
      name: '如何用 VloamClip 粘贴队列按序粘贴',
      description: '先排队复制多条内容，再在目标应用用 ⌘V / Ctrl+V 依次粘贴。',
      steps: [
        {
          name: '开启队列模式',
          text: '打开 VloamClip，启用粘贴队列，使新复制自动入队。',
        },
        {
          name: '按顺序复制',
          text: '依次复制需要的内容（链接、Token、JSON、话术等）。可选跳过相邻重复捕获。',
        },
        {
          name: '在目标应用粘贴',
          text: '聚焦目标输入框，连按 ⌘V / Ctrl+V；每次粘贴下一项。',
        },
        {
          name: '需要时重排或贴上一项',
          text: '粘贴前可拖拽排序；用「粘贴上一项」再贴一次上一条而不推进队列。',
        },
        {
          name: '贴空后结束',
          text: '队列为空时自动退出队列模式，系统粘贴恢复正常。',
        },
      ],
    },
    sections: [
      {
        heading: '为重复粘贴而生',
        body: '客服话术、表格填充、入职清单、多段配置，模式都一样。先收集，再按顺序贴，少来回切窗口。',
        bullets: [
          'FIFO / LIFO 两种顺序',
          '开启队列后复制自动入队',
          '拖拽排序；拖到删除区移除',
          '「下一项」高亮 + 底部 ⌘V / Ctrl+V 提示',
        ],
      },
      {
        heading: '贴键接管，贴完就停',
        body: '队列非空时，系统粘贴快捷键输出下一项。贴空后自动退出队列，避免误把最后一条再贴一遍。',
        bullets: [
          '可跳过相邻重复捕获（去重）',
          '入队提示显示序号与预览',
          '粘贴上一项（⌥⇧V / Ctrl+Shift+B）不改动队列',
          '历史页右键或 → 键可入队',
        ],
      },
    ],
    faq: [
      {
        q: '队列会一直接管粘贴吗？',
        a: '仅在队列开启且非空时。贴空后自动退出，恢复普通粘贴。',
      },
      {
        q: '同一条想贴两次怎么办？',
        a: '用「粘贴上一项」再贴刚贴过的那条，不会消耗队列下一项。',
      },
    ],
    related: related('zh', [R.history, R.favorites, R.shortcuts, R.preview]),
  },
};

export const clipboardHistoryPage: L = {
  en: {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Searchable Clipboard History (FTS5) | VloamClip',
    description:
      'Local clipboard history on macOS and Windows: full-text search, click to copy, double-click to paste, clear timestamps, history limits, and smooth long lists.',
    kicker: 'HISTORY',
    h1: 'Search what you copied—not just the last item.',
    lead: 'VloamClip saves the text you copy on your Mac or PC. Search it, preview it, copy it, or paste it—without losing the last clip every time you copy again.',
    definition:
      'Clipboard history is a searchable archive of text you copied earlier—not only the last item. VloamClip stores history locally with FTS5 search, click-to-copy, double-click paste, and previews on macOS and Windows.',
    sections: [
      {
        heading: 'When “what did I copy?” happens daily',
        body: 'Links, tokens, SQL, and customer IDs vanish from the system clipboard the moment you copy again. History search brings them back.',
        bullets: [
          'Full-text search that filters as you type',
          'Single-click copies; double-click pastes into the front app',
          '↑/↓ select · Enter copy · ⌘/Ctrl+Enter paste · Space preview',
          'Right-click: favorite, enqueue, delete',
        ],
      },
      {
        heading: 'History that stays easy to scan',
        body: 'Long lists stay smooth. Times line up in a simple timeline—today as HH:mm, earlier as MM-DD.',
        bullets: [
          'Set a history limit (default 500)',
          'Optional max size per clip (default 4 MB)',
          'Same text updates one row instead of endless copies',
          'Secret-like clips can show a sensitive badge',
        ],
      },
    ],
    faq: [
      {
        q: 'Is history uploaded?',
        a: 'No. Clips stay in a local database on your machine.',
      },
      {
        q: 'What about huge pastes?',
        a: 'You can skip oversized clips. JSON import also stops at 20 MiB.',
      },
    ],
    related: related('en', [R.favorites, R.queue, R.preview, R.privacy]),
  },
  zh: {
    category: 'features',
    slug: 'clipboard-history',
    title: '可搜索剪贴板历史（FTS5）— Mac/Windows | VloamClip',
    description:
      'macOS / Windows 本地剪贴板历史：全文搜索、单击复制、双击粘贴、等宽时间线、保留上限与流畅长列表，支持登录后 15 天试用与一次性解锁下载。',
    kicker: '历史记录',
    h1: '搜你复制过的——不只是最后一条。',
    lead: '后台把复制的文本写入本机数据库。搜索、预览、复制或粘贴——再复制一次也不会丢掉上一条。',
    definition:
      '剪贴板历史是可搜索的过往复制归档，不只是最后一条。VloamClip 用本机 FTS5 全文搜索，支持单击复制、双击粘贴与预览，覆盖 macOS 与 Windows。',
    sections: [
      {
        heading: '「刚才复制的是什么？」',
        body: '链接、令牌、SQL、客户 ID——再复制一次就从系统剪贴板消失。历史搜索把它们找回来。',
        bullets: [
          '全文搜索，输入即过滤',
          '单击复制；双击粘贴到前台应用',
          '↑/↓ 选择 · Enter 复制 · ⌘/Ctrl+Enter 粘贴 · 空格预览',
          '右键：加入常用、入队、删除',
        ],
      },
      {
        heading: '历史多了也扫得动',
        body: '长列表依然顺滑。时间对齐成时间轴——今天 HH:mm，更早 MM-DD。',
        bullets: [
          '可配置历史上限（默认 500）',
          '可限制单条收录大小（默认 4 MB）',
          '相同内容更新已有条目，少堆重复',
          '疑似密钥等内容可打敏感标记',
        ],
      },
    ],
    faq: [
      {
        q: '历史会上传吗？',
        a: '不会。内容保存在本机数据库。',
      },
      {
        q: '特别大的文本怎么办？',
        a: '可设置单条收录上限跳过超大内容；JSON 导入也有 20 MiB 上限。',
      },
    ],
    related: related('zh', [R.favorites, R.queue, R.preview, R.privacy]),
  },
};

export const favoritesPage: L = {
  en: {
    category: 'features',
    slug: 'favorites',
    title: 'Favorites — Reuse High-Frequency Clips | VloamClip',
    description:
      'Pin ticket replies, SSH hosts, invoice titles, and everyday snippets into Favorites. Same click/double-click paste flow as history, on macOS and Windows.',
    kicker: 'FAVORITES',
    h1: 'Keep what you paste most within one tab.',
    lead: 'Add clips you reuse all day to Favorites. They stay put when old history is cleaned up.',
    sections: [
      {
        heading: 'Built for lines you paste every day',
        body: 'Support replies, host addresses, and signature blocks should not fight noisy history. Favorites give them their own tab.',
        bullets: [
          'Add or remove from the history right-click menu',
          'Same click-to-copy / double-click-to-paste flow',
          'Survives normal history cleanup (unless you clear all)',
          'Optional: move a clip to the top when you paste it again',
        ],
      },
    ],
    faq: [
      {
        q: 'Are favorites synced to the cloud?',
        a: 'No. Favorites live in the same local database as history.',
      },
    ],
    related: related('en', [R.history, R.queue, R.privacy]),
  },
  zh: {
    category: 'features',
    slug: 'favorites',
    title: '常用收藏功能 — 高频片段一键复用下载 | VloamClip',
    description:
      '把工单话术、SSH 主机、发票抬头等加入常用收藏。与历史同一套单击复制 / 双击粘贴，支持 macOS / Windows 试用与一次性解锁。',
    kicker: '常用',
    h1: '高频内容，单独一页随时取。',
    lead: '从历史加入常用。清理旧历史时，常用项仍会保留——固定话术不会被刷走。',
    sections: [
      {
        heading: '给天天要贴的那几句',
        body: '客服回复、主机地址、收款信息、签名档，不该和嘈杂历史抢位置。常用页给它们固定入口。',
        bullets: [
          '历史右键即可加入 / 移出常用',
          '与历史相同的单击复制、双击粘贴',
          '普通清理历史时保留常用（清空全部除外）',
          '可选「复用时更新为最新」',
        ],
      },
    ],
    faq: [
      {
        q: '常用会同步到云端吗？',
        a: '不会。与历史同在本机数据库。',
      },
    ],
    related: related('zh', [R.history, R.queue, R.privacy]),
  },
};

export const shortcutsPage: L = {
  en: {
    category: 'features',
    slug: 'shortcuts',
    title: 'Global Shortcuts & Plain-Text Paste | VloamClip',
    description:
      'Customize panel toggle, paste as plain text, paste previous, queue paste, and optional Win+V takeover. Defaults avoid macOS Finder’s ⌘⌥V conflict.',
    kicker: 'SHORTCUTS',
    h1: 'Keyboard-first clipboard actions.',
    lead: 'Open the panel, paste plain text, or paste the last queue item again—without touching the mouse. Change every shortcut in Settings.',
    sections: [
      {
        heading: 'Defaults that match real apps',
        body: 'VloamClip ships with shortcuts that avoid common OS conflicts and still feel familiar.',
        bullets: [
          'Show / hide panel — Alt+C (or double-tap Alt / Ctrl)',
          'Paste as plain text — ⌘⇧V / Ctrl+Shift+V (strips rich text)',
          'Paste previous queue item — ⌥⇧V on Mac / Ctrl+Shift+B on Windows',
          'Queue paste next — ⌘V / Ctrl+V while the queue is active',
        ],
      },
      {
        heading: 'Windows extras',
        body: 'You can also take over Win+V so it opens VloamClip instead of the system clipboard history. When pasting into admin windows, run VloamClip with the same rights.',
        bullets: [
          'Win+V takeover is off by default—turn it on if you want it',
          'The recorder pauses global shortcuts while you set a new one',
          'Conflict checks help you avoid double-booked keys',
        ],
      },
    ],
    faq: [
      {
        q: 'Why not ⌘⌥V for paste previous on Mac?',
        a: 'Finder already uses ⌘⌥V (“Move Item Here”). VloamClip defaults to ⌥⇧V so the shortcut actually works.',
      },
    ],
    related: related('en', [R.queue, R.tray, R.history]),
  },
  zh: {
    category: 'features',
    slug: 'shortcuts',
    title: '全局快捷键与纯文本粘贴 — Mac/Windows | VloamClip',
    description:
      '自定义打开面板、纯文本粘贴、粘贴上一项、队列贴下一项，以及可选 Win+V 接管。默认避开 macOS Finder 的 ⌘⌥V 冲突，支持试用下载。',
    kicker: '快捷键',
    h1: '剪贴板动作，键盘优先。',
    lead: '打开面板、纯文本粘贴、再贴队列上一项——不必摸鼠标。设置里可全部改键。',
    sections: [
      {
        heading: '贴合真实应用的默认键',
        body: '避开常见系统冲突，又尽量符合肌肉记忆。',
        bullets: [
          '打开 / 关闭面板 — Alt+C（或双击 Alt / Ctrl）',
          '纯文本粘贴 — ⌘⇧V / Ctrl+Shift+V（去掉富文本格式）',
          '粘贴上一项 — Mac ⌥⇧V / Windows Ctrl+Shift+B',
          '队列贴下一项 — 队列开启时 ⌘V / Ctrl+V',
        ],
      },
      {
        heading: 'Windows 增强',
        body: '可选接管 Win+V，用 VloamClip 替代系统剪贴板历史。向管理员权限窗口粘贴时，请以相同权限运行。',
        bullets: [
          'Win+V 接管默认关闭，可选手动开启',
          '录制快捷键时会暂停全局热键',
          '冲突检测，少踩已占用的键',
        ],
      },
    ],
    faq: [
      {
        q: '为什么 Mac 不用 ⌘⌥V？',
        a: 'Finder 占用了 ⌘⌥V（「将项目移动到此处」）。默认改用 ⌥⇧V，全局快捷键才能稳定触发。',
      },
    ],
    related: related('zh', [R.queue, R.tray, R.history]),
  },
};

export const contentPreviewPage: L = {
  en: {
    category: 'features',
    slug: 'content-preview',
    title: 'Clipboard Content Preview — Hover or Space | VloamClip',
    description:
      'Preview long clips beside the panel with Space (default) or hover delay—EcoPaste-style, without pasting first. macOS and Windows.',
    kicker: 'PREVIEW',
    h1: 'Read the full clip before you paste.',
    lead: 'Long JSON, emails, and logs are hard to judge from a one-line list. Hold Space—or turn on hover—to open a side preview.',
    sections: [
      {
        heading: 'Preview without pasting first',
        body: 'Check that you grabbed the right token or paragraph. Then click or double-click when you are ready.',
        bullets: [
          'Space preview on by default',
          'Optional hover preview with 300 / 500 / 1000 ms delay',
          'Scrollable preview beside the main window',
          'Works from History, Favorites, and Queue',
        ],
      },
    ],
    related: related('en', [R.history, R.queue, R.favorites]),
  },
  zh: {
    category: 'features',
    slug: 'content-preview',
    title: '内容预览功能 — 悬停或空格看全文下载 | VloamClip',
    description:
      '空格（默认）或悬停延迟，在面板旁预览长文本——对齐 EcoPaste 交互，不必先粘贴。支持 macOS / Windows 剪贴板管理器试用下载。',
    kicker: '内容预览',
    h1: '先看清，再决定贴不贴。',
    lead: '长 JSON、邮件、日志很难靠一行列表判断。按住空格——或开启悬停——打开侧边预览。',
    sections: [
      {
        heading: '预览不等于粘贴',
        body: '确认内容无误后，再单击 / 双击执行。',
        bullets: [
          '默认开启空格预览',
          '可选悬停预览（300 / 500 / 1000 ms）',
          '主窗口旁可滚动预览',
          '历史 / 常用 / 队列列表均可用',
        ],
      },
    ],
    related: related('zh', [R.history, R.queue, R.favorites]),
  },
};

export const privacyPage: L = {
  en: {
    category: 'features',
    slug: 'privacy',
    title: 'Clipboard Privacy — Local Storage & Exclusions | VloamClip',
    description:
      'Local-first clipboard manager: skip password-manager secrets, exclude apps, hide secrets in the list, keep or clear history, and JSON import/export (20 MiB cap).',
    kicker: 'PRIVACY',
    h1: 'Your clips stay on your machine.',
    lead: 'History stays in a local database on your computer. Sign-in only checks your account unlock—clipboard text is not uploaded.',
    sections: [
      {
        heading: 'Skip what should never be logged',
        body: 'Password managers and secret-like strings can be filtered before they enter history.',
        bullets: [
          'Skip hidden clipboard types from password managers (Mac & Windows)',
          'Optional detection for tokens and similar secrets',
          'Hide sensitive items in the list; copy and paste still use full text',
          'Exclude apps by Bundle ID (Mac) or app path (Windows)',
        ],
      },
      {
        heading: 'Keep or clear history your way',
        body: 'Keep history forever, or auto-clear older items that are not favorites. Export JSON for backup; import has a hard size limit.',
        bullets: [
          'Keep forever, or auto-clear after 24h / 7d / 30d',
          'Optional: clear non-favorite history on quit',
          'Export all history, or favorites only',
          'Import capped at 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'Does signing in upload clipboard history?',
        a: 'No. Sign-in only covers account and unlock status. Clipboard content stays local.',
      },
    ],
    related: related('en', [R.history, R.favorites, R.tray]),
  },
  zh: {
    category: 'features',
    slug: 'privacy',
    title: '剪贴板隐私功能 — 本地存储与应用排除 | VloamClip',
    description:
      '本地优先剪贴板：跳过密码管理器敏感内容、按应用排除、列表脱敏、保留策略、退出清理，以及 JSON 导入导出（上限 20 MiB），支持试用。',
    kicker: '隐私',
    h1: '复制内容，默认留在本机。',
    lead: '历史保存在本机数据库。登录只校验账号解锁——不会上传剪贴板正文。',
    sections: [
      {
        heading: '不该进历史的，直接跳过',
        body: '密码管理器与疑似密钥可在入库前过滤。',
        bullets: [
          '跳过密码管理器的隐藏内容类型（Mac 与 Windows）',
          '可选检测 Token 等疑似密钥',
          '列表可脱敏显示，复制粘贴仍用原文',
          '按 Bundle ID（Mac）或程序路径（Windows）排除应用',
        ],
      },
      {
        heading: '保留与备份自己说了算',
        body: '永久保留，或自动清理未收藏的旧历史。JSON 导出备份；导入有硬上限。',
        bullets: [
          '保留：永久 / 24 小时 / 7 天 / 30 天',
          '可选退出时清空未收藏历史',
          '可导出全部或仅常用',
          '导入上限 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: '登录会上传历史吗？',
        a: '不会。登录只处理账号与解锁状态，剪贴板内容始终本地。',
      },
    ],
    related: related('zh', [R.history, R.favorites, R.tray]),
  },
};

export const trayAndWindowPage: L = {
  en: {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Menu Bar Tray & Keep Front | VloamClip',
    description:
      'Menu-bar / tray clipboard manager: Alt+C panel, keep-front pin, auto-hide on blur, launch at login, bilingual UI, and platform tray icons.',
    kicker: 'TRAY & WINDOW',
    h1: 'Always one shortcut away—never in the way.',
    lead: 'VloamClip lives in the menu bar or system tray. Open it when you need history or queue paste; hide it when you do not.',
    sections: [
      {
        heading: 'Stay available without Dock clutter',
        body: 'Click the tray icon or press Alt+C (you can change this). Right-click the tray for Settings or Quit.',
        bullets: [
          'macOS menu-bar icon follows light and dark mode',
          'Windows / Linux color tray icon for dark taskbars',
          'Launch at login',
          'Set the default panel size',
          'UI language: English / 中文',
        ],
      },
      {
        heading: 'Keep front when you are filling forms',
        body: 'Keep the panel on top and stop it from hiding when it loses focus. Release keep-front when you are done. This lasts for the current session only.',
        bullets: [
          'Keep front / release front from the panel',
          'Auto-hide on blur when keep-front is off',
          'The sign-in dialog stays open so it does not vanish with the panel',
        ],
      },
    ],
    related: related('en', [R.shortcuts, R.queue, R.privacy]),
  },
  zh: {
    category: 'features',
    slug: 'tray-and-window',
    title: '菜单栏托盘与保持前置 — Mac/Windows | VloamClip',
    description:
      '菜单栏 / 托盘剪贴板管理器：Alt+C 呼出面板、保持前置、失焦隐藏、开机自启、中英文界面，以及各平台托盘图标，支持登录后 15 天试用与一次性解锁下载。',
    kicker: '托盘与窗口',
    h1: '需要时出现，不需要时让开。',
    lead: 'VloamClip 常驻菜单栏或系统托盘。要用历史或队列时打开；用完即隐。',
    sections: [
      {
        heading: '常驻但不占 Dock',
        body: '点托盘图标或按 Alt+C（可改）。托盘右键可打开设置或退出。',
        bullets: [
          'macOS 菜单栏图标随系统深浅色自动变色',
          'Windows / Linux 彩色托盘，深色任务栏更好认',
          '开机自启',
          '可配置主面板默认尺寸',
          '界面语言：English / 中文',
        ],
      },
      {
        heading: '填表时保持前置',
        body: '保持前置后窗口置顶、失焦不隐藏；用完再取消。仅当前会话，不是永久置顶工具。',
        bullets: [
          '面板上一键保持前置 / 取消前置',
          '未前置时失焦自动隐藏',
          '登录框不会随面板一起消失',
        ],
      },
    ],
    related: related('zh', [R.shortcuts, R.queue, R.privacy]),
  },
};
