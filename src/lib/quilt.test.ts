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

  it('contains no pricing or baggage language', () => {
    for (const b of quiltBlocks) {
      expect(b.title).not.toMatch(/\$|price|baggage/i);
      expect(b.label).not.toMatch(/\$|price|baggage/i);
    }
  });
});
