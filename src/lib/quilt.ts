export type QuiltFamily = 'engineering' | 'small-business';

export interface QuiltBlockData {
  title: string;
  label: string;
  href: string;
  family: QuiltFamily;
  /** 'lg' spans two columns on desktop. */
  size?: 'sm' | 'lg';
  /** 'ink' is the third fabric: Ink fill, white text. */
  tone?: 'ink';
}

// Service names mirror the home page doors. Batch 2 swaps the hrefs for
// per-service slugs after PR #4 merges (see plan Task 6).
export const quiltBlocks: QuiltBlockData[] = [
  { title: 'Data engineering', label: 'engineering', href: '/services', family: 'engineering', size: 'lg', tone: 'ink' },
  { title: 'Python backend', label: 'engineering', href: '/services', family: 'engineering' },
  { title: 'AWS cloud', label: 'engineering', href: '/services', family: 'engineering' },
  { title: 'Fractional data engineer', label: 'engineering', href: '/services', family: 'engineering' },
  { title: 'Books and payroll cleanup', label: 'small business', href: '/services', family: 'small-business' },
  { title: 'AI automation and SOPs', label: 'small business', href: '/services', family: 'small-business', size: 'lg' },
  { title: 'Websites', label: 'small business', href: '/services', family: 'small-business' },
  { title: 'SEO', label: 'small business', href: '/services', family: 'small-business' },
];
