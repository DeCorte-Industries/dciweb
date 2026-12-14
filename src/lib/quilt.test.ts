import { describe, expect, it } from 'vitest';
import { quiltBlocks } from './quilt';

describe('quiltBlocks', () => {
  it('has eight blocks, four per family', () => {
    expect(quiltBlocks.length).toBe(8);
    expect(quiltBlocks.filter((b) => b.family === 'engineering').length).toBe(4);
    expect(quiltBlocks.filter((b) => b.family === 'small-business').length).toBe(4);
  });

  it('has title, label and a root-relative href on every block', () => {
    for (const b of quiltBlocks) {
      expect(b.title.length).toBeGreaterThan(0);
      expect(b.label.length).toBeGreaterThan(0);
      expect(b.href.startsWith('/')).toBe(true);
    }
  });

  it('labels are the bare family name, no ordinals', () => {
    for (const b of quiltBlocks) {
      expect(b.label).toBe(b.family === 'engineering' ? 'engineering' : 'small business');
      expect(b.label).not.toMatch(/\d|\//);
    }
  });

  it('has one two-column block per family and one Ink accent block', () => {
    for (const family of ['engineering', 'small-business']) {
      expect(quiltBlocks.filter((b) => b.family === family && b.size === 'lg').length).toBe(1);
    }
    expect(quiltBlocks.filter((b) => b.tone === 'ink').length).toBe(1);
  });

  it('contains no pricing or baggage language', () => {
    for (const b of quiltBlocks) {
      expect(b.title).not.toMatch(/\$|price|baggage/i);
      expect(b.label).not.toMatch(/\$|price|baggage/i);
    }
  });
});
