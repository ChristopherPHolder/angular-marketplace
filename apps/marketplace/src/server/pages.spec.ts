// @vitest-environment node
import { onTestFinished } from 'vitest';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import { Question, ask } from '@marketplace/server/http/testing';
import { MarketDefinition, markets } from '@marketplace/server/markets';
import { startServer } from './testing/start-server';

const LONG_FILE = 'asset'.repeat(500);

describe('servePages', () => {
  it('keeps files with a hash in their name for a year, and others for an hour', async () => {
    const get = await setup();

    const chunk = await get('/chunk-ABCD1234.js');
    const asset = await get('/assets/index-xc_ZG-Yc.js');
    const icon = await get('/favicon.ico');

    expect(chunk.body).toBe('chunk');
    expect(chunk.headers['cache-control']).toContain('immutable');
    expect(asset.headers['cache-control']).toContain('immutable');
    expect(icon.headers['cache-control']).toBe('public, max-age=3600');
  });

  it('sends the smaller file of a picture when that is enough', async () => {
    const get = await setup();

    const small = await get('/loft.avif?w=320');
    const large = await get('/loft.avif?w=960');
    const only = await get('/attic.avif?w=320');

    expect([small.body, large.body, only.body]).toEqual([
      'small loft',
      'loft',
      'attic',
    ]);
  });

  it.each([
    '/',
    '/sneakers/search/results?q=a',
    '/sneakers/listing/details/listing-details/demo%3A1.5',
    // A folder with files in it, such as `public/media`.
    '/media',
    // Nothing a file could be called.
    '/favicon.ico/more',
    '/%00',
  ])('draws a page for %s, that a proxy may keep', async (url) => {
    const get = await setup();

    const { body, headers } = await get(url);

    expect(body).toBe(`Page ${url}`);
    expect(headers).toMatchObject({
      vary: 'Cookie, Accept-Encoding',
      'cache-control': expect.stringContaining('s-maxage'),
      'x-content-type-options': 'nosniff',
    });
    expect(headers['set-cookie']).toBeUndefined();
  });

  it('keeps the page of somebody signed in to themselves', async () => {
    const get = await setup();

    const { headers } = await get('/sneakers', {
      headers: { cookie: 'session=abc' },
    });

    expect(headers['cache-control']).toBe('private, no-store');
  });

  it('says so when there is no page, and draws none for a write', async () => {
    const get = await setup();

    const missing = await get('/nowhere');
    const written = await get('/sneakers', { method: 'POST' });

    expect([missing.statusCode, written.statusCode]).toEqual([404, 404]);
    expect(missing.headers['cache-control']).toContain('no-store');
  });

  it('leads from an old address to the new one', async () => {
    const get = await setup([
      {
        ...sneakers,
        configuration: {
          ...sneakers.configuration,
          addresses: {
            redirects: [{ from: 'old-page', to: 'search/results?q=ñ' }],
          },
        },
      },
    ]);

    const { statusCode, headers } = await get('/old-page/');

    expect(statusCode).toBe(301);
    expect(headers['location']).toBe('/solestead/search/results?q=%C3%B1');
  });

  it('sends pages and files packed to browsers that can unpack them', async () => {
    const get = await setup();
    const headers = { 'accept-encoding': 'gzip, br' };

    const page = await get(`/${'long'.repeat(500)}`, { headers });
    const file = await get('/assets/long-ABCD1234.js', { headers });

    for (const { headers, rawPayload } of [page, file]) {
      expect(headers['content-encoding']).toBe('br');
      expect(headers['vary']).toMatch(/accept-encoding/i);
      expect(rawPayload.length).toBeLessThan(200);
    }
    expect(page.headers['vary']).toContain('Cookie');
    expect(brotliDecompressSync(file.rawPayload).toString()).toBe(LONG_FILE);
  });

  it('answers when a page breaks, and nobody keeps that', async () => {
    const get = await setup();

    const { statusCode, headers } = await get('/broken');

    expect(statusCode).toBe(500);
    expect(headers['cache-control']).toBe('no-store');
  });
});

const [sneakers] = markets;

async function setup(open: readonly MarketDefinition[] = []) {
  const files = await mkdtemp(join(tmpdir(), 'pages-'));
  await writeFile(join(files, 'chunk-ABCD1234.js'), 'chunk');
  await mkdir(join(files, 'assets'));
  await writeFile(join(files, 'assets/index-xc_ZG-Yc.js'), 'asset');
  await writeFile(join(files, 'assets/long-ABCD1234.js'), LONG_FILE);
  await writeFile(join(files, 'favicon.ico'), 'icon');
  await writeFile(join(files, 'loft.avif'), 'loft');
  await writeFile(join(files, 'loft-480.avif'), 'small loft');
  await writeFile(join(files, 'attic.avif'), 'attic');
  await mkdir(join(files, 'media'));
  onTestFinished(() => rm(files, { recursive: true }));
  const server = await startServer({
    markets: open,
    sourcesFor: () => [],
    pages: {
      files,
      draw: async ({ url }) => {
        const address = url?.replace('http://localhost', '');
        if (address === '/nowhere') return null;
        if (address === '/broken') throw new Error('This page broke');
        return new Response(`Page ${address}`, {
          headers: { 'Content-Type': 'text/html' },
        });
      },
    },
  });
  return (url: string, question: Omit<Question, 'url'> = {}) =>
    ask(server, { url, ...question });
}
