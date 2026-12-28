// @vitest-environment node
import { onTestFinished } from 'vitest';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import {
  RENDERING_STEPS,
  Rendering,
} from '@marketplace/core/configuration/util';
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
      vary: 'Cookie, X-Market, Accept-Encoding',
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

  it('shows the market somebody chose, at addresses without it', async () => {
    const get = await setup([sneakers, second]);

    const chosen = await get('/saved?market=solestead');
    const byCookie = await get('/saved', {
      headers: { cookie: 'market=solestead' },
    });
    const byHeader = await get('/saved', {
      headers: { 'x-market': 'solestead', cookie: `market=${other}` },
    });
    const unknown = await get('/saved', {
      headers: { cookie: 'market=nowhere' },
    });

    expect(chosen.statusCode).toBe(302);
    expect(chosen.headers['location']).toBe('/saved');
    expect(String(chosen.headers['set-cookie'])).toContain('market=solestead;');
    expect([byCookie.body, byHeader.body, unknown.body]).toEqual([
      'Page /saved in solestead',
      'Page /saved in solestead',
      'Page /saved',
    ]);
  });

  it('leads to the one address a page of a chosen market has', async () => {
    const get = await setup([sneakers, second]);
    const headers = { cookie: 'market=solestead' };

    const own = await get('/solestead/saved?page=2', { headers });
    const linked = await get(`/${other}/saved`, { headers });
    const fixed = await get(`/${other}/saved`, {
      headers: { 'x-market': 'solestead' },
    });
    const all = await get('/saved?market=', { headers });

    expect(own.headers['location']).toBe('/saved?page=2');
    // A link to another market changes the choice.
    expect(linked.headers['location']).toBe('/saved');
    expect(String(linked.headers['set-cookie'])).toContain(`market=${other};`);
    // Where a proxy decides, that address is a page of its market.
    expect(fixed.body).toBe(`Page /${other}/saved in solestead`);
    expect(String(all.headers['set-cookie'])).toContain('Max-Age=0');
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

  it('draws the pages of a market the way it asks for', async () => {
    const get = await setup([
      asking(sneakers, { streaming: true, cache: true }),
      asking(second, { server: false, streaming: true }),
    ]);

    const drawn = async (url: string, cookie = '') =>
      (await get(url, { headers: { cookie } })).headers['x-drawn'];

    expect(await drawn('/solestead/saved')).toBe('server,streaming,cache');
    expect(await drawn('/saved', 'market=solestead')).toBe(
      'server,streaming,cache',
    );
    // Without pages from the server there are none in parts either.
    expect(await drawn(`/${other}/saved`)).toBe('');
    // The list of markets belongs to none of them.
    expect(await drawn('/')).toBe('server');
  });

  it('does what it was told where a market says nothing', async () => {
    const get = await setup([sneakers, asking(second, { cache: false })], {
      server: true,
      streaming: true,
      cache: true,
    });

    const drawn = async (url: string) => (await get(url)).headers['x-drawn'];

    expect(await drawn('/solestead/saved')).toBe('server,streaming,cache');
    expect(await drawn(`/${other}/saved`)).toBe('server,streaming');
  });

  it('sends no page in parts where the server does not do that', async () => {
    const get = await setup([asking(sneakers, { streaming: true })], {
      server: true,
      streaming: false,
      cache: false,
    });

    const { headers } = await get('/solestead/saved');

    expect(headers['x-drawn']).toBe('server');
  });

  it('answers when a page breaks, and nobody keeps that', async () => {
    const get = await setup();

    const { statusCode, headers } = await get('/broken');

    expect(statusCode).toBe(500);
    expect(headers['cache-control']).toBe('no-store');
  });
});

const [sneakers, second] = markets;
const other = second.configuration.market;

const asking = (
  market: MarketDefinition,
  rendering: MarketDefinition['configuration']['rendering'],
): MarketDefinition => ({
  ...market,
  configuration: { ...market.configuration, rendering },
});

async function setup(
  open: readonly MarketDefinition[] = [],
  rendering?: Rendering,
) {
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
      rendering,
      draw: async ({ url }, market, how) => {
        const address = url?.replace('http://localhost', '');
        if (address === '/nowhere') return null;
        if (address === '/broken') throw new Error('This page broke');
        return new Response(`Page ${address}${market ? ` in ${market}` : ''}`, {
          headers: {
            'Content-Type': 'text/html',
            'x-drawn': RENDERING_STEPS.filter((step) => how[step]).join(','),
          },
        });
      },
    },
  });
  return (url: string, question: Omit<Question, 'url'> = {}) =>
    ask(server, { url, ...question });
}
