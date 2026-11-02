import {
  defaultLocale,
  isLocale,
  localeNames,
  type Locale,
} from './config';
import { deepMerge, type DeepPartial } from './merge';
import { shellOverrides } from './shell-overrides';

export type Lang = Locale;
export const defaultLang = defaultLocale;
/** @deprecated Prefer `localeNames` from `./config`. */
export const languages = localeNames;

const en = {
    meta: {
      title: 'Paste Queue for Mac & Windows | VloamClip',
      description:
        'Copy once, paste in order. Local-first clipboard with Paste Queue (FIFO/LIFO), searchable history, and favorites. 15-day trial on Mac and Windows.',
    },
    nav: {
      features: 'Features',
      compare: 'Compare',
      guides: 'Articles',
      changelog: 'Changelog',
      about: 'About',
      try: 'Pricing',
      menu: 'Menu',
      aria: 'Site',
    },
    download: {
      mac: 'Download for macOS',
      win: 'Download for Windows',
      macShort: 'macOS',
      winShort: 'Windows',
    },
    lang: {
      label: 'Language',
      en: 'EN',
      zh: '中文',
    },
    hero: {
      h1: 'Paste queue & clipboard history for Mac and Windows',
      tagline: 'Copy once. Paste in order.',
      sub: 'The system clipboard keeps only the last item. Queue clips to paste in order, then search history and pin favorites—local-first on macOS and Windows.',
      definition:
        'VloamClip is a local-first clipboard manager for macOS and Windows. It adds a paste queue (FIFO/LIFO) so you can copy many clips and paste them in order, plus searchable history and favorites. Clipboard data stays on your device; sign in for a 15-day full trial, then unlock with a one-time $5.99 purchase.',
      valueFeature: 'Paste queue',
      valueGuide: 'Why the system clipboard isn’t enough',
      ctaSecondary: 'Explore features',
      meta: '15-day trial · one-time $5.99 unlock',
      updated: 'Updated',
      previewLabel: 'VloamClip paste queue preview',
      previewCaption: 'URL → Token → JSON → paste → paste → paste.',
      shots: {
        queue: 'VloamClip paste queue: Next highlight advances as you paste',
        history: 'VloamClip clipboard history with search',
        favorites: 'VloamClip favorites list',
      },
      signals: [
        { mark: 'Queue', label: 'Paste in copy order' },
        { mark: '⌘⇧V', label: 'Plain-text paste' },
        { mark: 'Local-first', label: 'Stays on device' },
      ],
      flow: {
        copyKey: '⌘C',
        copy: 'Copy',
        queue: 'Queue',
        queueLabel: 'auto-enqueue',
        pasteKey: '⌘V',
        paste: 'paste in order',
        pasteHint: 'In the order you copied — or reverse it.',
      },
    },
    home: {
      highlightsTitle: 'Also a clipboard you will actually keep open',
      highlightsBody: 'After the queue, history and habits handle the rest of the day.',
      allFeatures: 'See all features',
      highlights: [
        {
          href: 'features/clipboard-history/',
          kicker: 'History',
          title: 'Everything you copied, within reach',
          body: 'Search, preview, and paste without digging through chat logs.',
        },
        {
          href: 'features/favorites/',
          kicker: 'Favorites',
          title: 'Pin what you reuse',
          body: 'Ticket replies, hosts, and snippets that survive cleanup.',
        },
        {
          href: 'features/privacy/',
          kicker: 'Local',
          title: 'Your clipboard stays yours',
          body: 'On-device storage. No cloud sync of clips.',
        },
        {
          href: 'alternatives/',
          kicker: 'Compare',
          title: 'Vs Paste, Ditto, system clip',
          body: 'Where a dedicated paste queue wins over last-copy-only.',
        },
      ],
    },
    featuresIndex: {
      title: 'VloamClip Features — Clipboard Manager for Mac & Windows',
      description:
        'Explore VloamClip: paste queue, searchable history, favorites, shortcuts, preview, privacy, and tray workflow on macOS and Windows.',
      heading: 'Features',
      lead: 'History, queue, favorites, shortcuts, preview, and privacy—built for repetitive desktop copy-paste.',
      learnMore: 'Learn more',
      backHome: 'Back to home',
    },
    alternativesIndex: {
      title: 'Clipboard Comparisons — Paste, Ditto, ClipClip | VloamClip',
      description:
        'Compare VloamClip with Paste, Ditto, ClipClip, CopyQ, and the system clipboard. History search, paste queue, Mac and Windows trial download.',
      heading: 'Compare clipboard tools',
      lead: 'Alternatives pages for the clipboard manager queries people search before installing.',
      learnMore: 'Read comparison',
      backHome: 'Back to home',
    },
    clipHub: {
      title: 'Clipboard Manager for Mac & Windows | VloamClip',
      description:
        'Clipboard manager hub: compare Paste, Ditto, ClipClip, and CopyQ, plus Mac/Windows buying guides. Try VloamClip paste queue and local history.',
      heading: 'Choose a clipboard manager',
      lead: 'Start from “clipboard manager” searches—compare tools, then download a 15-day trial with paste queue and searchable history.',
      learnMore: 'Read comparison',
      backHome: 'Back to home',
    },
    guidesIndex: {
      title: 'Clipboard Manager Guides for Mac & Windows | VloamClip',
      description:
        'Guides to picking a clipboard manager on macOS and Windows: search, queue paste, privacy, and keyboard workflow.',
      heading: 'Guides',
      lead: 'Long-tail help for developers and support teams who copy all day.',
      learnMore: 'Read guide',
      backHome: 'Back to home',
    },
    features: {
      introTitle: 'Everything you copied, always within reach',
      introBody:
        'Three tabs in one panel—history for search, favorites for reuse, and Paste Queue for ordered paste.',
      rows: [
        {
          id: 'history',
          kicker: 'HISTORY',
          title: 'Search, preview, paste from history',
          body: 'Silently records text you copy. Search filters instantly; single-click copies, double-click pastes into the focused app. Hover or Space for a full preview.',
          points: [
            'Full-text search · timeline timestamps',
            'Click to copy / double-click to paste',
            'Right-click: favorite, enqueue, delete',
          ],
          visual: 'history',
        },
        {
          id: 'queue',
          kicker: 'QUEUE',
          title: 'Paste in the order you copied',
          body: 'Turn on the queue and copies enqueue automatically. In the target app, press ⌘V / Ctrl+V repeatedly—in copy order, or reverse it. Drag to reorder; paste previous reuses the last item.',
          points: [
            'Copy order (FIFO) · or reverse (LIFO)',
            'Drag reorder · “Next” highlight · footer hint',
            'Paste previous without changing the queue',
          ],
          visual: 'queue',
          reverse: true,
        },
        {
          id: 'frequent',
          kicker: 'FAVORITES',
          title: 'Favorites: reuse what you paste most',
          body: 'Pin ticket replies, SSH hosts, invoice titles, and more. They survive normal history cleanup—grab them from the Favorites tab anytime.',
          points: [
            'Add / remove favorites',
            'Survives retention cleanup',
            'Same click / double-click paste flow',
          ],
          visual: 'frequent',
          reverse: true,
        },
      ],
    },
    extras: {
      title: 'Quiet details that stick',
      sub: 'Fewer switches. Fewer format surprises.',
      items: [
        {
          title: 'Keep front while filling forms',
          body: 'Stay on top and don’t hide on blur—release when you’re done.',
        },
        {
          title: 'Preview before you paste',
          body: 'Space or hover opens a side preview for long clips.',
        },
        {
          title: 'Custom shortcuts',
          body: 'Remap panel, plain paste, paste previous, and queue paste; optional Win+V.',
        },
        {
          title: 'Import / export',
          body: 'JSON backup for history or favorites-only. Import capped at 20 MiB.',
        },
      ],
    },
    who: {
      title: 'Built for developers first',
      sub: 'Then anyone who pastes the same kinds of clips all day—QA, support, ops, power users.',
      items: [
        {
          title: 'Developers',
          body: 'Copy URL, token, JSON, ID, SQL—then paste them in order without hunting history each time.',
        },
        {
          title: 'QA & support',
          body: 'Reuse ticket replies, env URLs, and repro steps without overwriting the last copy.',
        },
        {
          title: 'Ops & analysts',
          body: 'Hosts, queries, and ids stay queued or favorited—less window-switching.',
        },
      ],
    },
    local: {
      title: 'Your clipboard stays yours',
      body: 'Clips live in a local database on your device. No cloud sync of clipboard content. Privacy is why you can trust it with tokens and customer data—not the reason to download.',
      link: 'Privacy details',
    },
    pricing: {
      title: 'One-time unlock · $5.99',
      sub: '15-day trial after sign-in. Unlock without logging in first—unlock binds to your checkout email.',
      pathAria: 'Pricing path from pay-once unlock to subscription',
      pathNowLabel: 'Now',
      pathNowTitle: 'Pay once',
      pathNowBody: 'Long-term use',
      pathLaterLabel: 'Later',
      pathLaterTitle: 'Subscription',
      pathLaterBody: 'When this offer ends',
      items: [],
      priceAmount: '$5.99',
      jumpCta: 'See pricing',
      accountNote: 'Use the same email at checkout and when you sign in to VloamClip.',
      checkoutCta: 'Unlock now',
      checkoutLoading: 'Opening checkout…',
      checkoutSuccess: 'Payment received. Sign in to VloamClip with the email you used at checkout.',
      checkoutError: 'Could not open checkout. Try again in a moment.',
      policyBefore: 'By continuing to checkout, you agree to the ',
      policyTerms: 'Terms',
      policyBetween: ' and acknowledge the ',
      policyPrivacy: 'Privacy Policy',
      cardBadge: 'Instant Activation',
      cardTitle: 'Card Checkout',
      cardPerks: [
        '15-day full-featured free trial upon sign-in',
        'License binds directly to your checkout email',
        'Instant automatic activation after payment',
        'Includes all future updates (one-time purchase)',
        'Secure PCI-DSS compliant checkout',
      ],
      wechatBadge: 'China Domestic',
      wechatTitle: 'WeChat Pay',
      wechatLabel: 'Or pay with WeChat',
      qrAlt: 'WeChat QR code: scan to pay ¥30 one-time unlock',
      qrCaption: 'WeChat · ¥30 one-time',
      wechatNote: 'After paying, email your payment screenshot and unlock email to silverwq@qq.com.',
      wechatStep1: 'Scan QR to pay ¥30 and save receipt screenshot',
      wechatStep2: 'Email receipt & unlock email to:',
      wechatFootnote: 'We will verify and activate your license promptly.',
    },
    faq: {
      title: 'FAQ',
      items: [
        {
          q: 'Is it free?',
          a: 'Sign in for a 15-day full-app trial. A one-time $5.99 unlock covers long-term use; later we plan to switch to subscription pricing.',
        },
        {
          q: 'How do I pay?',
          a: 'Open Pricing and click Unlock now—that is the only button that starts checkout. You do not need to be signed in. Enter your email at card checkout—that email is unlocked. Then sign in to VloamClip with the same address.',
        },
        {
          q: 'Which account is unlocked after payment?',
          a: 'The email address you enter at checkout. If you already use VloamClip, pay with that same email. A new address creates (or unlocks) that account when you sign in.',
        },
        {
          q: 'Which platforms are supported?',
          a: 'macOS and Windows—use the download buttons on this page. On macOS, grant Accessibility on first launch.',
        },
        {
          q: 'Is clipboard content uploaded?',
          a: 'No. History stays in a local database and is never sent to external servers.',
        },
        {
          q: 'How is this different from the system clipboard?',
          a: 'The system clipboard keeps the last copy. VloamClip adds a Paste Queue so you can paste several clips in the order you copied—plus searchable history and favorites.',
        },
      ],
    },
    feedback: {
      title: 'Send feedback',
      sub: 'Bug report, feature idea, or unlock question — we’ll read every note.',
      contentLabel: 'Your message',
      contentPlaceholder: 'What happened, or what would help you most?',
      contactLabel: 'Phone or email',
      contactPlaceholder: 'So we can follow up if needed',
      submit: 'Submit feedback',
      sending: 'Sending…',
      success: 'Thanks — we received your feedback.',
      errorGeneric: 'Something went wrong. Please try again in a moment.',
      errorContact: 'Enter a valid phone number or email.',
      errorContent: 'Please write a short message (up to 2000 characters).',
    },
    final: {
      title: 'Download and start the trial',
      sub: 'macOS and Windows. Sign in for 15 days full access. Ready to unlock? Use Pricing above.',
      ctaSecondary: 'See pricing',
    },
    footer: {
      tagline: 'Local-first clipboard built around Paste Queue · 15-day trial · one-time $5.99',
      productTitle: 'Product',
      legalTitle: 'Legal',
      downloadTitle: 'Download',
      pricing: 'Pricing',
      feedback: 'Feedback',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Support',
      familyTitle: 'More from us',
      familyLabel: 'VloamDb',
      familyNote: 'Focused MySQL client for developers',
    },
    content: {
      backHome: 'Back to home',
      downloadMac: 'Download for macOS',
      downloadWin: 'Download for Windows',
      compareThem: 'Typical option',
      compareUs: 'VloamClip',
      faqTitle: 'FAQ',
      relatedTitle: 'Related reading',
      sameTagTitle: 'More on this topic',
      quickAnswerTitle: 'Quick answer',
      keyPointsTitle: 'Key points',
      switchTitle: 'Signs you should switch',
      comparisonDefaultHeading: 'Side-by-side comparison',
      verdictTitle: 'Bottom line',
      peerTitle: 'Also comparing other tools?',
      midCtaTitle: 'Try searchable history and paste queue free',
      midCtaSub: '15-day full trial after sign-in on macOS and Windows — one-time $5.99 unlock before subscription pricing.',
    },
    changelog: {
      title: 'VloamClip release notes — macOS & Windows',
      description:
        'Recent VloamClip updates: searchable clipboard history, paste queue improvements, and download versions for macOS and Windows.',
      heading: 'Release notes',
      lead: 'What changed in recent VloamClip builds.',
      backHome: 'Back to home',
      downloadMac: 'Download for macOS',
      downloadWin: 'Download for Windows',
      currentVersion: 'Current',
      released: 'Released',
    },
    trust: {
      backHome: 'Back to home',
      updated: 'Last updated',
    },
    notFound: {
      title: 'Page not found — VloamClip clipboard site',
      description:
        'This VloamClip page does not exist. Return home to download the clipboard manager for macOS and Windows.',
      heading: 'Page not found',
      body: 'The link may be broken, or the page was moved.',
      home: 'Back to home',
      suggestion: 'Did you mean',
    },
    panel: {
      search: 'Search history…',
      history: 'History',
      frequent: 'Favorites',
      queue: 'Queue',
      pin: 'Keep in front',
      next: 'Next',
      favorite: 'Favorites',
      queued: 'queued',
      pasteNext: '{key} pastes next',
      exitQueue: 'Exit queue',
    },
} as const;

const zh = {
    meta: {
      title: '反复复制，按序粘贴 — Mac / Windows 粘贴队列 | VloamClip',
      description:
        '复制一次，按序粘贴。VloamClip 以粘贴队列（按复制顺序或反向）为核心，附带可搜索历史与常用收藏，本地优先。macOS / Windows 15 天试用。',
    },
    nav: {
      features: '功能',
      compare: '对比',
      guides: '文章',
      changelog: '更新日志',
      about: '关于',
      try: '定价',
      menu: '菜单',
      aria: '站点导航',
    },
    download: {
      mac: '下载 macOS 版',
      win: '下载 Windows 版',
      macShort: 'macOS',
      winShort: 'Windows',
    },
    lang: {
      label: '语言',
      en: 'EN',
      zh: '中文',
    },
    hero: {
      h1: 'Mac / Windows 粘贴队列与剪贴板历史',
      tagline: '复制一次，按序粘贴。',
      sub: '系统剪贴板通常只留住最后一条。把内容排进队列按序粘贴，再用历史搜索和常用收藏补全一天——本地优先，支持 macOS 与 Windows。',
      definition:
        'VloamClip 是面向 macOS 与 Windows 的本地优先剪贴板管理器。它提供粘贴队列（FIFO/LIFO），让你连续复制多条后按顺序粘贴，并附带可搜索历史与常用收藏。剪贴内容默认留在本机；登录后可全功能试用 15 天，认可后一次性 $5.99 解锁长期使用。',
      valueFeature: '粘贴队列',
      valueGuide: '系统剪贴板不够用时怎么办',
      ctaSecondary: '查看功能',
      meta: '15 天试用 · 一次性 $5.99 解锁',
      updated: '更新于',
      previewLabel: 'VloamClip 粘贴队列预览',
      previewCaption: 'URL → Token → JSON → 粘贴 → 粘贴 → 粘贴。',
      shots: {
        queue: 'VloamClip 粘贴队列：按序粘贴时「下一项」高亮下移',
        history: 'VloamClip 剪贴板历史与搜索',
        favorites: 'VloamClip 常用收藏列表',
      },
      signals: [
        { mark: '队列', label: '按复制顺序粘贴' },
        { mark: '⌘⇧V', label: '纯文本粘贴' },
        { mark: '本地优先', label: '数据留在本机' },
      ],
      flow: {
        copyKey: '⌘C',
        copy: '复制',
        queue: '队列',
        queueLabel: '自动入队',
        pasteKey: '⌘V',
        paste: '按序粘贴',
        pasteHint: '按复制顺序——或反过来。',
      },
    },
    home: {
      highlightsTitle: '同时，它也是你会一直开着的剪贴板',
      highlightsBody: '队列解决有序粘贴；历史与习惯覆盖这一天的其余部分。',
      allFeatures: '查看全部功能',
      highlights: [
        {
          href: 'features/clipboard-history/',
          kicker: '历史',
          title: '复制过的内容，随时可及',
          body: '搜索、预览、粘贴，少翻聊天记录。',
        },
        {
          href: 'features/favorites/',
          kicker: '常用',
          title: '固定高频内容',
          body: '工单话术、主机、片段，清理历史后仍在。',
        },
        {
          href: 'features/privacy/',
          kicker: '本地',
          title: '剪贴板内容留在你这边',
          body: '本机存储，不同步剪贴内容到云端。',
        },
        {
          href: 'alternatives/',
          kicker: '对比',
          title: '相对 Paste、Ditto、系统剪贴板',
          body: '专用粘贴队列相对「只留最后一次」赢在哪里。',
        },
      ],
    },
    featuresIndex: {
      title: 'VloamClip 功能 — Mac/Windows 剪贴板管理器',
      description:
        '了解 VloamClip：粘贴队列、可搜索历史、常用、快捷键、预览、隐私与托盘工作流，支持 macOS / Windows 试用与一次性解锁。',
      heading: '功能',
      lead: '历史、队列、常用、快捷键、预览与隐私——为桌面重复粘贴而生。',
      learnMore: '了解更多',
      backHome: '返回首页',
    },
    alternativesIndex: {
      title: '剪贴板管理器对比 — Paste、Ditto、ClipClip 等 | VloamClip',
      description:
        '对比 VloamClip 与 Paste、Ditto、ClipClip、CopyQ、系统剪贴板。历史搜索、粘贴队列，Mac / Windows 剪贴板管理器试用下载。',
      heading: '剪贴板工具对比',
      lead: '针对「剪贴板管理器」「Paste 替代」等搜索词的对比页，承接竞品自然流量。',
      learnMore: '查看对比',
      backHome: '返回首页',
    },
    clipHub: {
      title: '剪贴板管理器怎么选 — 对比 Paste、Ditto 等 | VloamClip',
      description:
        '剪贴板管理器选型：汇总 Paste、Ditto、ClipClip 对比与 Mac/Windows 指南，试用 VloamClip 全文搜索与粘贴队列。',
      heading: '剪贴板管理器选型与对比',
      lead: '从「剪贴板管理器」「Mac 剪贴板历史」等搜索进入，先看对比再下载试用。',
      learnMore: '查看对比',
      backHome: '返回首页',
    },
    guidesIndex: {
      title: '剪贴板管理器选型指南 — Mac / Windows | VloamClip',
      description:
        'macOS 与 Windows 上如何选择剪贴板管理器：全文搜索、队列粘贴、隐私设置、快捷键与 VloamClip 试用下载说明，含安装包。',
      heading: '指南',
      lead: '为每天大量复制粘贴的开发者和客服准备的长尾内容。',
      learnMore: '阅读指南',
      backHome: '返回首页',
    },
    features: {
      introTitle: '复制过的内容，随时可及',
      introBody: '同一个面板里的三个标签：历史用来搜，常用用来钉，粘贴队列用来按顺序粘。',
      rows: [
        {
          id: 'history',
          kicker: 'HISTORY',
          title: '历史：搜索、预览、直接粘贴',
          body: '后台静默记录复制过的文本。顶部搜索即时过滤；单击复制，双击粘贴到当前焦点应用。悬停或空格可预览全文。',
          points: ['全文搜索 · 等宽时间线', '单击复制 / 双击粘贴', '右键：常用、入队、删除'],
          visual: 'history',
        },
        {
          id: 'queue',
          kicker: 'QUEUE',
          title: '按你复制的顺序粘贴',
          body: '开启队列后内容自动入队。到目标应用反复按 ⌘V / Ctrl+V——按复制顺序，或反过来。可拖拽排序；粘贴上一项可复用刚贴过的内容。',
          points: ['按复制顺序 · 或反向', '拖拽排序 · 「下一项」高亮 · 底部提示', '粘贴上一项不改动队列'],
          visual: 'queue',
          reverse: true,
        },
        {
          id: 'frequent',
          kicker: 'FREQUENT',
          title: '常用：高频内容一键复用',
          body: '把工单话术、SSH、发票抬头等加入常用。普通清理历史时仍保留，面板里随时点取。',
          points: ['加入常用 / 移出常用', '清理历史时保留', '与历史同一套粘贴交互'],
          visual: 'frequent',
          reverse: true,
        },
      ],
    },
    extras: {
      title: '安静但好用的细节',
      sub: '少切换。少格式惊吓。',
      items: [
        {
          title: '填表时保持前置',
          body: '前置后失焦不隐藏、保持最前；用完再取消。',
        },
        {
          title: '粘贴前先预览',
          body: '空格或悬停打开侧边预览，长文本先看再贴。',
        },
        {
          title: '自定义快捷键',
          body: '面板、纯文本、粘贴上一项、队列贴键均可改；可选 Win+V。',
        },
        {
          title: '导入导出',
          body: '历史或仅常用可导出 JSON；导入上限 20 MiB。',
        },
      ],
    },
    who: {
      title: '先给开发者，再扩到天天粘贴的人',
      sub: '然后是 QA、客服、运维与重度用户——和 VloamDb 的画像高度重叠。',
      items: [
        {
          title: '开发者',
          body: '复制 URL、Token、JSON、ID、SQL，再按顺序贴出——不必每次翻历史。',
        },
        {
          title: 'QA 与客服',
          body: '工单回复、环境地址、复现步骤反复复用，不被「最后一次复制」覆盖。',
        },
        {
          title: '运维与分析',
          body: '主机、查询、编号可入队或进常用，少切换窗口。',
        },
      ],
    },
    local: {
      title: '剪贴板内容留在你这边',
      body: '内容存在本机数据库。不同步剪贴内容到云端。隐私是信任理由——不是下载理由；但 token 与客户信息确实适合留在本地。',
      link: '隐私说明',
    },
    pricing: {
      title: '一次性解锁 · $5.99 / ¥30',
      sub: '登录后可试用 15 天。卡支付 $5.99，或微信扫码 ¥30 一次性解锁；解锁绑定你提供的邮箱。',
      pathAria: '从一次性解锁到后续订阅的定价路径',
      pathNowLabel: '现在',
      pathNowTitle: '付一次',
      pathNowBody: '长期使用',
      pathLaterLabel: '后续',
      pathLaterTitle: '改为订阅',
      pathLaterBody: '当前报价结束后',
      items: [],
      priceAmount: '$5.99',
      jumpCta: '查看定价',
      accountNote: '结账邮箱即解锁账号，请用同一邮箱登录客户端。',
      checkoutCta: '立即解锁',
      checkoutLoading: '正在打开收银台…',
      checkoutSuccess: '已收到付款。用结账时填写的邮箱登录 VloamClip 即可使用。',
      checkoutError: '暂时无法打开收银台，请稍后再试。',
      policyBefore: '继续结账即表示您同意',
      policyTerms: '服务条款',
      policyBetween: '并已阅读',
      policyPrivacy: '隐私政策',
      cardBadge: '即时自动激活',
      cardTitle: '银行卡 / 国际卡',
      cardPerks: [
        '登录即享 15 天全功能免费试用',
        '结账邮箱即解锁账号，客户端直接登录',
        '收银台自动化结算，付完即刻生效',
        '包含后续版本更新，一次付费长期可用',
        'PCI-DSS 安全标准，不存任何敏感卡密',
      ],
      wechatBadge: '国内推荐',
      wechatTitle: '微信扫码支付',
      wechatLabel: '国内也可微信扫码',
      qrAlt: '微信收款码：扫描支付 ¥30 一次性解锁',
      qrCaption: '微信扫码 · 一次性 ¥30',
      wechatNote: '付款后请将截图与要解锁的邮箱发至 silverwq@qq.com，我们会尽快开通。',
      wechatStep1: '微信扫码付款 ¥30 并保存支付截图',
      wechatStep2: '将截图及要解锁的邮箱发送至：',
      wechatFootnote: '收到邮件后我们会尽快为您开通并回复确认。',
    },
    faq: {
      title: '常见问题',
      items: [
        {
          q: '是免费的吗？',
          a: '登录后可全功能试用 15 天。卡支付一次性 $5.99，或微信扫码 ¥30，均可解锁长期使用；后续将改为订阅制。',
        },
        {
          q: '怎么付费？',
          a: '打开定价区：点「立即解锁」走卡支付收银台（结账邮箱即解锁账号）；国内也可扫本页微信收款码付 ¥30，付款后把截图与解锁邮箱发到 silverwq@qq.com。',
        },
        {
          q: '购买后解锁的是哪个账号？',
          a: '结账时填写的邮箱。若你已在用 VloamClip，请填同一邮箱；新邮箱会在登录时对应该账号并完成解锁。',
        },
        {
          q: '支持哪些系统？',
          a: 'macOS 与 Windows——本页提供直链下载。macOS 首次使用需在「辅助功能」中授权。',
        },
        {
          q: '剪切板内容会上传吗？',
          a: '不会。历史仅保存在本机数据库，不会发到外部服务器。',
        },
        {
          q: '和系统自带剪贴板有什么区别？',
          a: '系统剪贴板通常只留最后一次复制。VloamClip 加上粘贴队列，让你可以按复制顺序连贴多条——并附带可搜索历史与常用。',
        },
      ],
    },
    feedback: {
      title: '意见反馈',
      sub: '缺陷、想法或解锁相关问题都可以写，我们会逐条查看。',
      contentLabel: '反馈内容',
      contentPlaceholder: '发生了什么，或你希望怎样改进？',
      contactLabel: '手机号或邮箱',
      contactPlaceholder: '便于我们必要时联系你',
      submit: '提交反馈',
      sending: '提交中…',
      success: '已收到，感谢反馈。',
      errorGeneric: '提交失败，请稍后再试。',
      errorContact: '请填写有效的手机号或邮箱。',
      errorContent: '请填写反馈内容（不超过 2000 字）。',
    },
    final: {
      title: '下载应用，开始试用',
      sub: 'macOS / Windows 安装包。登录后全功能 15 天。若要解锁，请到上方定价区。',
      ctaSecondary: '查看定价',
    },
    footer: {
      tagline: '以粘贴队列为核心的本地优先剪贴板 · 15 天试用 · 一次性 $5.99',
      productTitle: '产品',
      legalTitle: '法律信息',
      downloadTitle: '下载',
      pricing: '定价',
      feedback: '反馈',
      privacy: '隐私政策',
      terms: '服务条款',
      contact: '客服邮箱',
      familyTitle: '更多产品',
      familyLabel: 'VloamDb',
      familyNote: '给开发者的专注 MySQL 客户端',
    },
    content: {
      backHome: '返回首页',
      downloadMac: '下载 macOS 版',
      downloadWin: '下载 Windows 版',
      compareThem: '常见方案',
      compareUs: 'VloamClip',
      faqTitle: '常见问题',
      relatedTitle: '延伸阅读',
      sameTagTitle: '同主题推荐',
      quickAnswerTitle: '一句话答案',
      keyPointsTitle: '要点',
      switchTitle: '出现这些情况，就该考虑换了',
      comparisonDefaultHeading: '功能与体验对比',
      verdictTitle: '一句话结论',
      peerTitle: '还在对比其他剪贴板工具？',
      midCtaTitle: '免费试用历史搜索与粘贴队列',
      midCtaSub: '登录后全功能试用 15 天（macOS / Windows），一次性 $5.99 解锁；后续将改为订阅。',
    },
    changelog: {
      title: 'VloamClip 更新日志 — macOS 与 Windows 版本',
      description:
        'VloamClip 剪贴板管理器近期版本：历史搜索、粘贴队列优化，以及 macOS / Windows 安装包版本号、更新说明与官网下载链接。',
      heading: '更新日志',
      lead: '近期 VloamClip 版本变更记录。',
      backHome: '返回首页',
      downloadMac: '下载 macOS 版',
      downloadWin: '下载 Windows 版',
      currentVersion: '当前版本',
      released: '发布于',
    },
    trust: {
      backHome: '返回首页',
      updated: '更新日期',
    },
    notFound: {
      title: '页面不存在 — VloamClip 剪切板官网',
      description:
        'VloamClip 站点上没有这个页面。可返回首页下载 macOS 与 Windows 剪切板管理器。',
      heading: '页面不存在',
      body: '链接可能已失效，或页面已被移动。',
      home: '返回首页',
      suggestion: '你是否要找',
    },
    panel: {
      search: '搜索历史…',
      history: '历史',
      frequent: '常用',
      queue: '队列',
      pin: '保持前置',
      next: '下一项',
      favorite: '常用',
      queued: '项排队中',
      pasteNext: '{key} 贴下一项',
      exitQueue: '退出队列',
    },
} as const;

export type UiBundle = DeepPartial<typeof en> & typeof en;

function mergeShell(override: DeepPartial<typeof en>): typeof en {
  return deepMerge(en as unknown as Record<string, unknown>, override) as typeof en;
}

export const ui = {
  en,
  es: mergeShell(shellOverrides.es as DeepPartial<typeof en>),
  fr: mergeShell(shellOverrides.fr as DeepPartial<typeof en>),
  de: mergeShell(shellOverrides.de as DeepPartial<typeof en>),
  pt: mergeShell(shellOverrides.pt as DeepPartial<typeof en>),
  it: mergeShell(shellOverrides.it as DeepPartial<typeof en>),
  nl: mergeShell(shellOverrides.nl as DeepPartial<typeof en>),
  pl: mergeShell(shellOverrides.pl as DeepPartial<typeof en>),
  ro: mergeShell(shellOverrides.ro as DeepPartial<typeof en>),
  zh: zh as unknown as typeof en,
} satisfies Record<Locale, typeof en>;

export function getLang(locale: string | undefined): Lang {
  if (locale && isLocale(locale)) return locale;
  return defaultLocale;
}

export function useTranslations(lang: Lang) {
  return ui[lang] ?? ui.en;
}

export function localePath(lang: Lang, path = '') {
  const clean = path.replace(/^\//, '');
  if (lang === defaultLocale) return clean ? `/clip/${clean}` : '/clip/';
  return clean ? `/${lang}/clip/${clean}` : `/${lang}/clip/`;
}
