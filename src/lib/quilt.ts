export type QuiltFamily = 'engineering' | 'small-business';

export interface QuiltBlockData {
  title: string;
  label: string;
  href: string;
  family: QuiltFamily;
}

// Service names mirror the home page doors. Batch 2 swaps the hrefs for
// per-service slugs after PR #4 merges (see plan Task 6).
// INVENTED COPY: review (mono labels such as "engineering / 01")
export const quiltBlocks: QuiltBlockData[] = [
  { title: 'Data engineering', label: 'engineering / 01', href: '/services', family: 'engineering' },
  { title: 'Python backend', label: 'engineering / 02', href: '/services', family: 'engineering' },
  { title: 'AWS cloud', label: 'engineering / 03', href: '/services', family: 'engineering' },
  { title: 'Fractional data engineer', label: 'engineering / 04', href: '/services', family: 'engineering' },
  { title: 'Books and payroll cleanup', label: 'small business / 01', href: '/services', family: 'small-business' },
  { title: 'AI automation and SOPs', label: 'small business / 02', href: '/services', family: 'small-business' },
  { title: 'Websites', label: 'small business / 03', href: '/services', family: 'small-business' },
  { title: 'SEO', label: 'small business / 04', href: '/services', family: 'small-business' },
];
