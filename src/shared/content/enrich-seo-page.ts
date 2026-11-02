import type { Locale } from '../../vloamclip/i18n/config';
import type { ContentPageData } from './types';

/** Ensure every SEO page ships quickAnswer / keyPoints / tags / faq for AI + FAQPage. */
export function enrichSeoPage(
  page: ContentPageData,
  key: string,
  lang: Locale = 'en',
): ContentPageData {
  const [category] = key.split('/') as [ContentPageData['category'], string];
  const tags =
    page.tags && page.tags.length > 0
      ? page.tags
      : defaultTags(category, page.slug);

  const quickAnswer = page.quickAnswer?.trim() || page.lead.trim();
  const keyPoints =
    page.keyPoints && page.keyPoints.length > 0
      ? page.keyPoints
      : deriveKeyPoints(page);

  const faq = page.faq && page.faq.length > 0 ? page.faq : defaultFaq(lang, page.slug);

  return {
    ...page,
    tags,
    quickAnswer,
    keyPoints,
    faq,
  };
}

function defaultFaq(lang: Locale, slug: string) {
  const isOsGuide = slug.includes('mac') || slug.includes('windows');
  if (lang === 'zh') {
    return [
      {
        q: isOsGuide ? '怎么下载试用？' : 'VloamDb 只支持 MySQL 吗？',
        a: isOsGuide
          ? '点本页 macOS / Windows 下载按钮。浏览表免费；登录后跑 SQL 试用 15 天，再一次性解锁。'
          : '是，刻意只做 MySQL。Postgres / Oracle 等多引擎场景请继续用其他工具。',
      },
      {
        q: '解锁是订阅吗？',
        a: '不是。试用后为一次性解锁，绑定结账邮箱，不是按月席位费。',
      },
    ];
  }
  return [
    {
      q: isOsGuide ? 'Where do I download a trial?' : 'Does VloamDb support MySQL only?',
      a: isOsGuide
        ? 'Use the download buttons on this page for macOS or Windows. Browse tables free; sign in to run SQL for a 15-day trial, then unlock once.'
        : 'Yes—VloamDb is a MySQL-only desktop client for macOS and Windows. Keep another tool for Postgres, Oracle, or multi-engine DBA work.',
    },
    {
      q: 'Is unlock a subscription?',
      a: 'No. After the trial, unlock is a one-time purchase bound to your checkout email—not a monthly seat fee.',
    },
  ];
}

function defaultTags(category: ContentPageData['category'], slug: string): string[] {
  const base =
    category === 'guides' || category === 'articles'
      ? ['mysql-client', 'guide']
      : category === 'alternatives'
        ? ['mysql-client', 'alternative']
        : ['mysql-client', 'feature'];
  const parts = slug.split('-').filter((p) => p.length > 2);
  return [...new Set([...base, ...parts.slice(0, 3)])];
}

function deriveKeyPoints(page: ContentPageData): string[] {
  const fromBullets = page.sections.flatMap((s) => s.bullets ?? []).slice(0, 4);
  if (fromBullets.length >= 3) return fromBullets;
  const fromHeadings = page.sections.map((s) => s.heading).slice(0, 4);
  if (fromHeadings.length > 0) return fromHeadings;
  return [page.lead];
}
