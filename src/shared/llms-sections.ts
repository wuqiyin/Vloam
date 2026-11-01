import type { LlmsTxtSection } from '@jdevalk/astro-seo-graph';

const SITE = 'https://vloam.com';

/** Curated llms.txt sections — English official surface first, then locales. */
export function clipLlmsTxtSections(): LlmsTxtSection[] {
  return [
    {
      name: 'Start here',
      links: [
        {
          url: `${SITE}/clip/`,
          title: 'VloamClip — paste queue & clipboard history',
          description:
            'Local-first clipboard manager for macOS and Windows. Paste queue (FIFO/LIFO), searchable history, favorites. 15-day trial, one-time $5.99 unlock.',
        },
        {
          url: `${SITE}/pricing.md`,
          title: 'Pricing (structured markdown)',
          description:
            'Trial $0 for 15 days; one-time $5.99 unlock; subscription planned later. Agent-readable tiers and limits.',
        },
        {
          url: `${SITE}/clip.md`,
          title: 'Home (markdown alternate)',
          description: 'Clean markdown of the homepage for agents that prefer text/markdown.',
        },
      ],
    },
    {
      name: 'Product & features',
      links: [
        {
          url: `${SITE}/clip/features/paste-queue/`,
          title: 'Paste Queue',
          description: 'Copy many, paste in order with FIFO/LIFO, reorder, and paste previous.',
        },
        {
          url: `${SITE}/clip/features/clipboard-history/`,
          title: 'Clipboard history search',
          description: 'FTS5 full-text search across local clipboard history.',
        },
        {
          url: `${SITE}/clip/features/favorites/`,
          title: 'Favorites',
          description: 'Pin high-frequency clips that survive history cleanup.',
        },
        {
          url: `${SITE}/clip/features/privacy/`,
          title: 'Privacy & exclusions',
          description: 'Local-first storage, password-manager skip, app exclusions.',
        },
        {
          url: `${SITE}/clip/features/`,
          title: 'All features',
          description: 'Index of paste queue, history, favorites, shortcuts, preview, tray.',
        },
        {
          url: `${SITE}/clip/about/`,
          title: 'About',
          description: 'Product summary, platforms, pricing overview, support contact.',
        },
        {
          url: `${SITE}/clip/clipboard-manager/`,
          title: 'Clipboard manager hub',
          description: 'Compare Paste, Ditto, ClipClip, CopyQ and jump into Mac/Windows guides.',
        },
      ],
    },
    {
      name: 'Guides',
      links: [
        {
          url: `${SITE}/clip/guides/clipboard-beyond-system/`,
          title: 'When the system clipboard is not enough',
          description: 'History vs favorites vs paste queue; privacy checks; 10-minute trial plan.',
        },
        {
          url: `${SITE}/clip/guides/clipboard-manager-mac/`,
          title: 'Choose a clipboard manager on Mac (2026)',
          description: 'Apple Silicon, shortcuts, local-first checklist.',
        },
        {
          url: `${SITE}/clip/guides/clipboard-manager-windows/`,
          title: 'Choose a clipboard manager on Windows (2026)',
          description: 'Beyond Win+V: search, queue paste, privacy.',
        },
      ],
    },
    {
      name: 'Comparisons',
      links: [
        {
          url: `${SITE}/clip/alternatives/system-clipboard/`,
          title: 'vs system clipboard',
          description: 'One-slot OS clipboard vs searchable history and paste queue.',
        },
        {
          url: `${SITE}/clip/alternatives/paste/`,
          title: 'Paste alternative',
          description: 'Mac Paste app vs VloamClip queue + Windows + local-first.',
        },
        {
          url: `${SITE}/clip/alternatives/ditto/`,
          title: 'Ditto alternative',
          description: 'Classic Windows tray utility vs modern search and queue.',
        },
        {
          url: `${SITE}/clip/alternatives/clipclip/`,
          title: 'ClipClip alternative',
          description: 'Folder-centric Windows manager vs FTS + Mac parity.',
        },
        {
          url: `${SITE}/clip/alternatives/copyq/`,
          title: 'CopyQ alternative',
          description: 'Scriptable power-user tool vs team-ready queue and search.',
        },
        {
          url: `${SITE}/clip/alternatives/`,
          title: 'All comparisons',
          description: 'Index of clipboard tool comparisons.',
        },
      ],
    },
    {
      name: 'Locales (home)',
      links: [
        { url: `${SITE}/es/clip/`, title: 'Español', description: 'Inicio VloamClip en español.' },
        { url: `${SITE}/fr/clip/`, title: 'Français', description: 'Accueil VloamClip en français.' },
        { url: `${SITE}/de/clip/`, title: 'Deutsch', description: 'VloamClip Startseite auf Deutsch.' },
        { url: `${SITE}/pt/clip/`, title: 'Português', description: 'Início VloamClip em português.' },
        { url: `${SITE}/it/clip/`, title: 'Italiano', description: 'Home VloamClip in italiano.' },
        { url: `${SITE}/nl/clip/`, title: 'Nederlands', description: 'VloamClip startpagina in het Nederlands.' },
        { url: `${SITE}/pl/clip/`, title: 'Polski', description: 'Strona główna VloamClip po polsku.' },
        { url: `${SITE}/ro/clip/`, title: 'Română', description: 'Acasă VloamClip în română.' },
        { url: `${SITE}/zh/clip/`, title: '简体中文', description: 'VloamClip 中文首页：粘贴队列与剪贴板历史。' },
      ],
    },
    {
      name: 'Legal & changelog',
      links: [
        {
          url: `${SITE}/clip/contact/`,
          title: 'Contact & support',
          description: 'Support email, feedback form, billing and unlock help.',
        },
        {
          url: `${SITE}/clip/privacy/`,
          title: 'Privacy Policy',
          description: 'How VloamClip handles personal data and payments.',
        },
        {
          url: `${SITE}/clip/terms/`,
          title: 'Terms of Service',
          description: 'One-time unlock, refunds, and checkout terms.',
        },
        {
          url: `${SITE}/clip/changelog/`,
          title: 'Changelog',
          description: 'Release notes for macOS and Windows builds.',
        },
      ],
    },
  ];
}
