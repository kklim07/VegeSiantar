import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const readme = readFileSync(resolve(process.cwd(), 'README.md'), 'utf8');

describe('README handoff contract', () => {
  it('explains the local development, favorite-menu image, and Cloudflare handoff', () => {
    expect(readme).toContain('pnpm dev');
    expect(readme).toContain('pnpm build');
    expect(readme).toContain('pnpm run deploy');
    expect(readme).toContain('src/content/site.ts');
    expect(readme).toContain('public/images/');
    expect(readme).toContain('siteContent.favorites');
    expect(readme).toContain('photo.src');
    expect(readme).toContain('/favoritesmenu');
  });
});
