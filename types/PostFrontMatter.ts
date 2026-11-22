export type PostFrontMatter = {
  title: string;
  date: string;
  tags: string[];
  lastmod?: string;
  draft?: boolean;
  summary?: string;
  /** One-paragraph answer shown in a callout above the body, and in the .md copy */
  tldr?: string;
  /** End-of-post call to action; defaults to booking a call */
  cta?: { text: string; label: string; href: string };
  images?: string[];
  authors?: string[];
  layout?: string;
  readingTime: any;
  canonicalUrl?: string;
  slug: string;
  fileName: string;
};
