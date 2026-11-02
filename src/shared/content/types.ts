export type ContentCategory = 'alternatives' | 'features' | 'guides' | 'articles';

export type ContentSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ContentComparisonRow = {
  label: string;
  them: string;
  us: string;
};

export type ContentFaq = { q: string; a: string };

export type ContentRelatedLink = { href: string; label: string };

/** One SEO landing page (alternatives / features / guides). */
export type ContentPageData = {
  category: ContentCategory;
  slug: string;
  /** Lower values appear first on category index pages. */
  order?: number;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  /**
   * Self-contained 40–60 word definition for AI extraction
   * (“What is X?”). Shown after the lead when set.
   */
  definition?: string;
  /** 40–90 word direct answer for AI Overviews / featured snippets. */
  quickAnswer?: string;
  /** Scannable takeaways shown under the AI summary box. */
  keyPoints?: string[];
  /** Topic tags for same-tag related recommendations. */
  tags?: string[];
  sections: ContentSection[];
  /** Long-form editorial metadata. When set, ContentPage uses its article layout. */
  publishedDate?: string;
  updatedDate?: string;
  author?: string;
  authorHref?: string;
  readingMinutes?: number;
  editorialNote?: string;
  sources?: ContentRelatedLink[];
  /** HowTo JSON-LD steps (guides with a clear procedure). */
  howTo?: {
    name: string;
    description: string;
    steps: Array<{ name: string; text: string }>;
  };
  /** Signs the reader should switch — shown on comparison pages. */
  switchTriggers?: string[];
  comparison?: ContentComparisonRow[];
  comparisonHeading?: string;
  comparisonThemLabel?: string;
  comparisonUsLabel?: string;
  /** Short bottom-line after the comparison table. */
  verdict?: string;
  faq?: ContentFaq[];
  /** Links to other comparison pages on the same site. */
  peerLinks?: ContentRelatedLink[];
  related?: ContentRelatedLink[];
};

export type ChangelogEntry = {
  version: string;
  date: string;
  /** Prefer locale key; fall back to `en` when a translation is missing. */
  highlights: { en: string[]; zh?: string[] } & Partial<Record<string, string[]>>;
};

export type ChangelogFile = {
  entries: ChangelogEntry[];
};
