import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const readme = readFileSync(resolve(process.cwd(), 'README.md'), 'utf8');

describe('README handoff contract', () => {
  it('explains the local development, image, and Cloudflare commands', () => {
    expect(readme).toContain('npm run dev');
    expect(readme).toContain('npm run build');
    expect(readme).toContain('npm run deploy');
    expect(readme).toContain('src/content/site.ts');
    expect(readme).toContain('public/images/');
  });
});
