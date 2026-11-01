import {
  assembleGraph,
  buildImageObject,
  buildPiece,
  buildWebPage,
  buildWebSite,
  makeIds,
} from '@jdevalk/seo-graph-core';
import { TRUST_OPERATOR } from './trust-operator';

type FaqItem = { q: string; a: string };

const ORG_DESCRIPTION =
  'VloamClip is a local-first clipboard manager for macOS and Windows: paste queue (FIFO/LIFO), searchable history, and favorites. Clipboard data stays on device; 15-day full trial, then one-time $5.99 unlock.';

export type BreadcrumbEntry = { name: string; item: string };

export function buildLandingGraph(options: {
  siteUrl: string;
  pageUrl: string;
  title: string;
  description: string;
  siteName: string;
  operatingSystem: string;
  applicationCategory: string;
  faq: readonly FaqItem[];
  ogImageUrl: string;
  breadcrumbs?: BreadcrumbEntry[];
  article?: {
    datePublished: string;
    dateModified?: string;
    authorName: string;
  };
  howTo?: {
    name: string;
    description: string;
    steps: Array<{ name: string; text: string }>;
  };
  /** BCP-47 language tag, e.g. `en-US`, `zh-CN`. */
  inLanguage?: string;
}) {
  const {
    siteUrl,
    pageUrl,
    title,
    description,
    siteName,
    operatingSystem,
    applicationCategory,
    faq,
    ogImageUrl,
    breadcrumbs,
    article,
    howTo,
    inLanguage: inLanguageOpt,
  } = options;

  const ids = makeIds({ siteUrl });
  const orgId = ids.organization(siteName.toLowerCase());

  const inLanguage =
    inLanguageOpt ??
    (pageUrl.includes('/zh/') || pageUrl.endsWith('/zh') ? 'zh-CN' : 'en-US');
  const homeUrl = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;

  const origin = siteUrl.replace(/\/$/, '');
  const organization = buildPiece({
    '@type': 'Organization',
    '@id': orgId,
    name: siteName,
    url: siteUrl,
    description: ORG_DESCRIPTION,
    // Square brand mark — never reuse the OG share card.
    logo: `${origin}/logo.png`,
    email: TRUST_OPERATOR.emails.support,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: TRUST_OPERATOR.emails.support,
      url: `${origin}/contact/`,
      availableLanguage: ['en', 'zh'],
    },
    copyrightHolder: { '@id': orgId },
    copyrightYear: new Date().getFullYear(),
    knowsAbout: [
      siteName,
      applicationCategory,
      operatingSystem,
      'clipboard manager',
      'paste queue',
      'clipboard history',
    ],
    publishingPrinciples: `${origin}/privacy/`,
  });

  const website = buildWebSite(
    {
      url: homeUrl,
      name: siteName,
      description,
      publisher: { '@id': orgId },
      inLanguage,
      // No native on-site search — omit SearchAction (Google site: targets are invalid for sitelinks).
    },
    ids,
  );

  const primaryImage = buildImageObject(
    {
      pageUrl,
      url: ogImageUrl,
      width: 1200,
      height: 675,
      caption: title,
      inLanguage,
    },
    ids,
  );

  const webpage = buildWebPage(
    {
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': ids.website },
      primaryImage: { '@id': ids.primaryImage(pageUrl) },
      inLanguage,
    },
    ids,
  );

  const breadcrumbItems =
    breadcrumbs ??
    (inLanguage === 'zh-CN'
      ? [
          { name: siteName, item: homeUrl },
          { name: title, item: pageUrl },
        ]
      : [{ name: title, item: pageUrl }]);

  const breadcrumb = buildPiece({
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumbItems.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  });

  const software = buildPiece({
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name: siteName,
    description,
    applicationCategory,
    operatingSystem,
    image: ogImageUrl,
    downloadUrl: homeUrl,
    offers: {
      '@type': 'Offer',
      price: '5.99',
      priceCurrency: 'USD',
      description: '15-day full trial; Paste Queue for ordered paste; one-time $5.99 unlock (subscription pricing planned later)',
      availability: 'https://schema.org/InStock',
    },
  });

  const graphPieces = [organization, website, primaryImage, webpage, breadcrumb, software];

  if (article) {
    graphPieces.push(
      buildPiece({
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: title,
        description,
        datePublished: article.datePublished,
        dateModified: article.dateModified ?? article.datePublished,
        author: {
          '@type': 'Organization',
          '@id': `${pageUrl}#author`,
          name: article.authorName,
          parentOrganization: { '@id': orgId },
        },
        publisher: { '@id': orgId },
        mainEntityOfPage: { '@id': pageUrl },
        image: { '@id': ids.primaryImage(pageUrl) },
        inLanguage,
      }),
    );
  }

  if (faq.length > 0) {
    graphPieces.push(
      buildPiece({
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        isPartOf: { '@id': pageUrl },
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }),
    );
  }

  // HowTo rich results were retired by Google (Sep 2023). Keep procedural copy in
  // page body / howTo props for humans; do not emit HowTo JSON-LD.
  void howTo;

  return assembleGraph(graphPieces, { warnOnDanglingReferences: true });
}
