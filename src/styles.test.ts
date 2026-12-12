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

describe('menu-paper visual contract', () => {
  it('uses the approved paper, ink, tomato, and hairline list system accessibly', () => {
    expect(styles).toContain('--paper: #f4efe4;');
    expect(styles).toContain('--ink: #123c2b;');
    expect(styles).toContain('--tomato: #bd3d2d;');
    expect(styles).toContain('--rule: #c8c2b6;');
    expect(styles).toContain('background: var(--tomato);');
    expect(styles).toContain('.favorites-menu__list');
    expect(styles).toContain('.favorites-menu__row');
    expect(styles).toContain('.contact-section');
    expect(styles).toContain('grid-template-columns: 1fr;');
    expect(styles).not.toContain('linear-gradient');
    expect(styles).toMatch(
      /\.site-header__brand,\s*\.site-footer__brand\s*\{[^}]*display: inline-flex;[^}]*align-items: center;[^}]*min-height: 44px;/,
    );
    expect(contrastRatio('#ffffff', '#bd3d2d')).toBeGreaterThanOrEqual(4.5);
  });
});
