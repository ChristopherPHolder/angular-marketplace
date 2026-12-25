// @vitest-environment node
import { onTestFinished } from 'vitest';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import { createServer } from './create-server';

const LONG_FILE = 'asset'.repeat(500);

describe('pages', () => {
  it('keeps files with a hash in their name for a year, and others for an hour', async () => {
    const app = await setup();

    const chunk = await app.inject('/chunk-ABCD1234.js');
    const asset = await app.inject('/assets/index-xc_ZG-Yc.js');
    const icon = await app.inject('/favicon.ico');

    expect(chunk.body).toBe('chunk');
    expect(chunk.headers['cache-control']).toContain('immutable');
    expect(asset.headers['cache-control']).toContain('immutable');
    expect(icon.headers['cache-control']).toBe('public, max-age=3600');
  });

  it.each([
    '/',
    '/sneakers/search/results?q=a',
    '/sneakers/listing/details/listing-details/demo%3A1.5',
    // A folder with files in it, such as `public/media`.
    '/media',
  ])('draws a page for %s, that a proxy may keep', async (url) => {
    const app = await setup();

    const { body, headers } = await app.inject(url);

    expect(body).toBe(`Page ${url}`);
    expect(headers).toMatchObject({
      vary: 'Cookie',
      'cache-control': expect.stringContaining('s-maxage'),
      'x-content-type-options': 'nosniff',
    });
    expect(headers['set-cookie']).toBeUndefined();
  });

  it('keeps the page of somebody signed in to themselves', async () => {
    const app = await setup();

    const { headers } = await app.inject({
      url: '/sneakers',
      cookies: { session: 'abc' },
    });

    expect(headers['cache-control']).toBe('private, no-store');
  });

  it('says so when there is no page, and draws none for a write', async () => {
    const app = await setup();

    const missing = await app.inject('/nowhere');
    const written = await app.inject({ method: 'POST', url: '/sneakers' });

    expect([missing.statusCode, written.statusCode]).toEqual([404, 404]);
  });

  it('sends pages and files packed to browsers that can unpack them', async () => {
    const app = await setup();
    const headers = { 'accept-encoding': 'gzip, br' };

    const page = await app.inject({ url: `/${'long'.repeat(500)}`, headers });
    const file = await app.inject({ url: '/assets/long-ABCD1234.js', headers });

    for (const { headers, rawPayload } of [page, file]) {
      expect(headers['content-encoding']).toBe('br');
      expect(headers['vary']).toMatch(/accept-encoding/i);
      expect(rawPayload.length).toBeLessThan(200);
    }
    expect(page.headers['vary']).toContain('Cookie');
    expect(brotliDecompressSync(file.rawPayload).toString()).toBe(LONG_FILE);
  });

  it('answers when a page breaks, and nobody keeps that', async () => {
    const app = await setup();

    const { statusCode, headers } = await app.inject('/broken');

    expect(statusCode).toBe(500);
    expect(headers['cache-control']).toBe('no-store');
  });
});

async function setup() {
  const files = await mkdtemp(join(tmpdir(), 'pages-'));
  await writeFile(join(files, 'chunk-ABCD1234.js'), 'chunk');
  await mkdir(join(files, 'assets'));
  await writeFile(join(files, 'assets/index-xc_ZG-Yc.js'), 'asset');
  await writeFile(join(files, 'assets/long-ABCD1234.js'), LONG_FILE);
  await writeFile(join(files, 'favicon.ico'), 'icon');
  await mkdir(join(files, 'media'));
  const app = createServer({
    markets: [],
    sourcesFor: () => [],
    pages: {
      files,
      draw: async ({ url }) => {
        if (url === '/nowhere') return null;
        if (url === '/broken') throw new Error('This page broke');
        return new Response(`Page ${url}`, {
          headers: { 'Content-Type': 'text/html' },
        });
      },
    },
  });
  onTestFinished(async () => {
    await app.close();
    await rm(files, { recursive: true });
  });
  return app;
}
