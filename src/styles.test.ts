import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const styles = readFileSync(resolve(process.cwd(), 'src/styles.css'), 'utf8');

function relativeLuminance(hex: string) {
  const channels = hex
    .replace('#', '')
    .match(/.{2}/g)!
    .map((value) => Number.parseInt(value, 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(first: string, second: string) {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort(
    (left, right) => right - left,
  );

  return (lighter + 0.05) / (darker + 0.05);
}

describe('accessibility color contract', () => {
  it('uses accessible colors for primary action labels and partnership body copy', () => {
    expect(styles).toContain('--action-clay: #bc4933;');
    expect(styles).toContain('--partner-copy: #d8e8d4;');
    expect(styles).toContain('background: var(--action-clay);');
    expect(styles).toContain('.partner p:not(.section-label) { color: var(--partner-copy); }');
    expect(contrastRatio('#ffffff', '#bc4933')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#d8e8d4', '#0b504e')).toBeGreaterThanOrEqual(4.5);
  });
});
