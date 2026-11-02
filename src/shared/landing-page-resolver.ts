import type { GraphEntity } from '@jdevalk/seo-graph-core';
import type { Locale } from '../vloamclip/i18n/config';
import { isLocale, localeTags } from '../vloamclip/i18n/config';
import type { ContentCategory, ContentPageData } from './content/types';
import { pickLocalized } from './content/localized';
import { readChangelog } from './content/read-changelog';
import { buildLandingGraph } from './landing-graph';
import {
  mdSlugFromPath,
  ogImagePathFromPagePath,
  pageUrl,
  type LandingPageEntry,
  type SiteSeoConfig,
} from './site-seo';
import type { TrustSlug } from './site-seo';
import { getTrustPage, type TrustPageContent, type TrustProduct } from './trust-content';

type UiBundle = {
  meta: { title: string; description: string };
  hero: { h1: string; sub: string; definition?: string; tagline?: string };
  features: { introTitle: string; introBody: string; rows: readonly { title: string; body: string }[] };
  pricing?: {
    title: string;
    sub: string;
    priceAmount: string;
    pathNowTitle: string;
    pathNowBody: string;
    pathLaterTitle: string;
    pathLaterBody: string;
    accountNote: string;
  };
  faq: { title: string; items: readonly { q: string; a: string }[] };
  final: { title: string; sub: string };
  featuresIndex?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
  };
  alternativesIndex?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
  };
  guidesIndex?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
  };
  changelog?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
  };
  mysqlHub?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    learnMore: string;
    backHome: string;
  };
  clipHub?: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    learnMore: string;
    backHome: string;
  };
  notFound?: {
    title: string;
    description: string;
    heading: string;
    body: string;
  };
};

export type LandingResolverDeps = {
  config: SiteSeoConfig;
  uiFor: (locale: Locale) => UiBundle;
  trustProduct: TrustProduct;
  seoPages: Record<string, import('./content/localized').LocalizedPage>;
};

export type LandingMeta = {
  title: string;
  description: string;
  faq: readonly { q: string; a: string }[];
  publishedDate?: string;
  updatedDate?: string;
  author?: string;
  howTo?: ContentPageData['howTo'];
};

function langFromPath(path: string): Locale {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] && isLocale(parts[0])) return parts[0];
  return 'en';
}

function stripLocalePrefix(path: string): string {
  const parts = path.split('/').filter(Boolean);
  if (parts[0] && isLocale(parts[0])) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}/` : '/';
  }
  return path.endsWith('/') || path === '/' ? path : `${path}/`;
}

/** Strip locale + product (`clip`|`db`) so `/zh/db/features/` → `/features/`. */
function stripProductPrefix(path: string): string {
  const stripped = stripLocalePrefix(path);
  const match = stripped.match(/^\/(clip|db)(\/.*)?$/);
  if (!match) return stripped;
  const rest = match[2];
  if (!rest || rest === '/') return '/';
  return rest.endsWith('/') ? rest : `${rest}/`;
}

function trustSlugFromPath(path: string): TrustSlug | null {
  const match = stripProductPrefix(path).match(/^\/(privacy|terms|about|contact)\/?$/);
  return match ? (match[1] as TrustSlug) : null;
}

function categoryIndexFromPath(path: string): ContentCategory | null {
  const match = stripProductPrefix(path).match(/^\/(features|alternatives|guides|articles)\/?$/);
  return match ? (match[1] as ContentCategory) : null;
}

function contentKeyFromPath(path: string): string | null {
  const match = stripProductPrefix(path).match(
    /^\/(alternatives|features|guides|articles)\/([^/]+)\/?$/,
  );
  return match ? `${match[1]}/${match[2]}` : null;
}

function isChangelog(path: string): boolean {
  return stripProductPrefix(path) === '/changelog/';
}

function isMysqlHub(path: string): boolean {
  const stripped = stripProductPrefix(path);
  return stripped === '/mysql-client/' || path.includes('mysql客户端');
}

function isClipHub(path: string): boolean {
  if (path === '/zh/剪贴板管理器/') return true;
  return stripProductPrefix(path) === '/clipboard-manager/';
}

function isHome(path: string): boolean {
  const stripped = stripProductPrefix(path);
  return stripped === '/' || path === '/';
}

function indexMeta(
  ui: UiBundle,
  category: ContentCategory,
): Pick<LandingMeta, 'title' | 'description'> {
  if (category === 'features' && ui.featuresIndex) {
    return { title: ui.featuresIndex.title, description: ui.featuresIndex.description };
  }
  if (category === 'alternatives' && ui.alternativesIndex) {
    return { title: ui.alternativesIndex.title, description: ui.alternativesIndex.description };
  }
  if ((category === 'guides' || category === 'articles') && ui.guidesIndex) {
    return { title: ui.guidesIndex.title, description: ui.guidesIndex.description };
  }
  return { title: ui.meta.title, description: ui.meta.description };
}

function homeMarkdown(ui: UiBundle, lang: Locale): string {
  const features = ui.features.rows
    .map((row) => `### ${row.title}\n\n${row.body}`)
    .join('\n\n');
  const faq = ui.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join('\n\n');
  const definitionHeading = lang === 'zh' ? 'VloamClip 是什么？' : 'What is VloamClip?';
  const definition = ui.hero.definition?.trim()
    ? `\n\n## ${definitionHeading}\n\n${ui.hero.definition.trim()}`
    : '';
  const pricingLinkLabel =
    lang === 'zh' ? '机器可读定价' : 'Structured pricing for agents';
  const pricing = ui.pricing
    ? `

## ${ui.pricing.title}

${ui.pricing.sub}

- **Trial:** 15-day full app after sign-in ($0)
- **One-time unlock:** ${ui.pricing.priceAmount} one-time (${ui.pricing.pathNowTitle} — ${ui.pricing.pathNowBody})
- **Later:** ${ui.pricing.pathLaterTitle} — ${ui.pricing.pathLaterBody}
- ${ui.pricing.accountNote}

${pricingLinkLabel}: https://vloam.com/pricing.md`
    : '';
  return `# ${ui.hero.h1}

${ui.hero.sub}${definition}

## ${ui.features.introTitle}

${ui.features.introBody}

${features}
${pricing}

## ${ui.faq.title}

${faq}

## ${ui.final.title}

${ui.final.sub}
`;
}

function trustMarkdown(trust: TrustPageContent): string {
  const sections = trust.sections
    .map((section) => `## ${section.heading}\n\n${section.body}`)
    .join('\n\n');
  return `# ${trust.heading}

${sections}
`;
}

function contentMarkdown(page: ContentPageData): string {
  const sections = page.sections
    .map((section) => {
      const bullets = section.bullets?.map((item) => `- ${item}`).join('\n');
      return `## ${section.heading}\n\n${section.body}${bullets ? `\n\n${bullets}` : ''}`;
    })
    .join('\n\n');
  const triggers = page.switchTriggers?.map((item) => `- ${item}`).join('\n');
  const comparison =
    page.comparison
      ?.map((row) => `| ${row.label} | ${row.them} | ${row.us} |`)
      .join('\n') ?? '';
  const faq =
    page.faq?.map((item) => `### ${item.q}\n\n${item.a}`).join('\n\n') ?? '';
  const sources =
    page.sources?.map((source) => `- [${source.label}](${source.href})`).join('\n') ?? '';
  const definition = page.definition?.trim()
    ? `\n\n## Definition\n\n${page.definition.trim()}`
    : '';
  return `# ${page.h1}

${page.lead}${definition}${page.editorialNote ? `\n\n> ${page.editorialNote}` : ''}

${sections}${triggers ? `\n\n## Switch triggers\n\n${triggers}` : ''}${comparison ? `\n\n## Comparison\n\n| | Them | Us |\n| --- | --- | --- |\n${comparison}` : ''}${page.verdict ? `\n\n## Verdict\n\n${page.verdict}` : ''}${sources ? `\n\n## Sources\n\n${sources}` : ''}${faq ? `\n\n## FAQ\n\n${faq}` : ''}
`;
}

function changelogMarkdown(
  deps: LandingResolverDeps,
  lang: Locale,
): string {
  const ui = deps.uiFor(lang);
  const contentLang = lang === 'zh' ? 'zh' : 'en';
  const { entries } = readChangelog(deps.trustProduct);
  const blocks = entries.map((entry) => {
    const highlights = entry.highlights[contentLang].map((line) => `- ${line}`).join('\n');
    return `## ${entry.version} (${entry.date})\n\n${highlights}`;
  });
  return `# ${ui.changelog?.heading ?? 'Changelog'}

${ui.changelog?.lead ?? ''}

${blocks.join('\n\n')}
`;
}

export function resolveLandingMeta(
  page: LandingPageEntry,
  deps: LandingResolverDeps,
): LandingMeta {
  const lang = langFromPath(page.path);
  const ui = deps.uiFor(lang);

  if (page.path === '/404') {
    const notFound = deps.uiFor('en').notFound;
    return {
      title: notFound?.title ?? 'Page not found',
      description: notFound?.description ?? '',
      faq: [],
    };
  }

  if (isHome(page.path)) {
    return { title: ui.meta.title, description: ui.meta.description, faq: ui.faq.items };
  }

  const trustSlug = trustSlugFromPath(page.path);
  if (trustSlug) {
    const trust = getTrustPage(deps.trustProduct, trustSlug, lang);
    return { title: trust.title, description: trust.description, faq: [] };
  }

  const indexCategory = categoryIndexFromPath(page.path);
  if (indexCategory) {
    const meta = indexMeta(ui, indexCategory);
    return { ...meta, faq: [] };
  }

  if (isChangelog(page.path)) {
    return {
      title: ui.changelog?.title ?? ui.meta.title,
      description: ui.changelog?.description ?? ui.meta.description,
      faq: [],
    };
  }

  if (isMysqlHub(page.path) && ui.mysqlHub) {
    return { title: ui.mysqlHub.title, description: ui.mysqlHub.description, faq: [] };
  }

  if (isClipHub(page.path) && ui.clipHub) {
    return { title: ui.clipHub.title, description: ui.clipHub.description, faq: [] };
  }

  const contentKey = contentKeyFromPath(page.path);
  if (contentKey) {
    const localized = deps.seoPages[contentKey];
    if (localized) {
      const content = pickLocalized(localized, lang);
      return {
        title: content.title,
        description: content.description,
        faq: content.faq ?? [],
        publishedDate: content.publishedDate,
        updatedDate: content.updatedDate,
        author: content.author,
        howTo: content.howTo,
      };
    }
  }

  return { title: ui.meta.title, description: ui.meta.description, faq: [] };
}

export function resolveLandingMarkdownBody(
  page: LandingPageEntry,
  deps: LandingResolverDeps,
): string {
  const lang = langFromPath(page.path);
  const ui = deps.uiFor(lang);

  if (page.path === '/404') {
    const notFound = deps.uiFor('en').notFound;
    return `# ${notFound?.heading ?? 'Not found'}

${notFound?.body ?? 'The link may be broken, or the page was moved.'}

- Home: https://vloam.com/clip/
- Agent map: https://vloam.com/llms.txt
- Pricing: https://vloam.com/pricing.md
- Contact: https://vloam.com/clip/contact/
`;
  }

  if (isHome(page.path)) return homeMarkdown(ui, lang);

  const trustSlug = trustSlugFromPath(page.path);
  if (trustSlug) return trustMarkdown(getTrustPage(deps.trustProduct, trustSlug, lang));

  const indexCategory = categoryIndexFromPath(page.path);
  if (indexCategory) {
    const index =
      indexCategory === 'features'
        ? ui.featuresIndex
        : indexCategory === 'alternatives'
          ? ui.alternativesIndex
          : indexCategory === 'articles'
            ? ui.guidesIndex
            : ui.guidesIndex;
    return `# ${index?.heading ?? indexCategory}\n\n${index?.lead ?? ''}\n`;
  }

  if (isChangelog(page.path)) return changelogMarkdown(deps, lang);

  if (isMysqlHub(page.path) && ui.mysqlHub) {
    return `# ${ui.mysqlHub.heading}\n\n${ui.mysqlHub.lead}\n`;
  }

  if (isClipHub(page.path) && ui.clipHub) {
    return `# ${ui.clipHub.heading}\n\n${ui.clipHub.lead}\n`;
  }

  const contentKey = contentKeyFromPath(page.path);
  if (contentKey) {
    const localized = deps.seoPages[contentKey];
    if (localized) return contentMarkdown(pickLocalized(localized, lang));
  }

  return `# ${ui.meta.title}\n\n${ui.meta.description}\n`;
}

export function resolveLandingGraphPieces(
  page: LandingPageEntry,
  deps: LandingResolverDeps,
): GraphEntity[] {
  const meta = resolveLandingMeta(page, deps);
  const lang = langFromPath(page.path);
  const graph = buildLandingGraph({
    siteUrl: deps.config.siteUrl,
    pageUrl: pageUrl(deps.config, page.path),
    title: meta.title,
    description: meta.description,
    siteName: deps.config.siteName,
    operatingSystem: deps.config.operatingSystem,
    applicationCategory: deps.config.applicationCategory,
    faq: meta.faq,
    ogImageUrl: new URL(ogImagePathFromPagePath(page.path), deps.config.siteUrl).href,
    inLanguage: localeTags[lang],
    article:
      meta.publishedDate && meta.author
        ? {
            datePublished: meta.publishedDate,
            dateModified: meta.updatedDate,
            authorName: meta.author,
          }
        : undefined,
    howTo: meta.howTo,
  });
  return graph['@graph'] as GraphEntity[];
}

/** Short tagline for OG cards (≤ 48 chars). */
export function resolveLandingOgTagline(
  page: LandingPageEntry,
  deps: LandingResolverDeps,
): string {
  const meta = resolveLandingMeta(page, deps);
  const tagline = meta.title.replace(/\s*[|—–-]\s*Vloam(Db|Clip).*$/i, '').trim();
  return tagline.length <= 48 ? tagline : `${tagline.slice(0, 45)}…`;
}

export { mdSlugFromPath };