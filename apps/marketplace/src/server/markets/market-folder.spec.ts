// @vitest-environment node
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import { Question, ask } from '@marketplace/server/http/testing';
import { markets } from '@marketplace/server/markets';
import { startServer } from '../testing/start-server';

describe('a folder with markets of your own', () => {
  it('serves the pictures of a market, and nothing that lies next to them', async () => {
    const get = await setup();

    const picture = await get('/market-files/solestead/loft.txt');
    const asked = await get('/market-files/solestead/loft.txt', {
      method: 'HEAD',
    });
    const outside = await get('/market-files/solestead/..%2faddresses.json');

    expect(picture.body).toBe('loft');
    expect(picture.headers['cache-control']).toBe('public, max-age=86400');
    expect(asked.statusCode).toBe(200);
    expect(outside.statusCode).toBe(404);
  });

  it('leads an address of the site it was copied from to the new one', async () => {
    const get = await setup();

    const { statusCode, headers } = await get('/solestead/ad/7');

    expect(statusCode).toBe(301);
    expect(headers['location']).toBe('/solestead/listing/details/demo:7');
  });
});

/** `solestead.json` next to the folder `solestead`, as in `markets/`. */
async function setup() {
  const folder = await mkdtemp(join(tmpdir(), 'markets-'));
  onTestFinished(() => rm(folder, { recursive: true }));
  await mkdir(join(folder, 'solestead/files'), { recursive: true });
  await writeFile(join(folder, 'solestead.json'), '{}');
  await writeFile(join(folder, 'solestead/files/loft.txt'), 'loft');
  await writeFile(
    join(folder, 'solestead/addresses.json'),
    JSON.stringify([{ from: 'ad/7', to: 'listing/details/demo:7' }]),
  );
  const server = await startServer({
    markets,
    sourcesFor: () => [],
    marketsFolder: folder,
    pages: { files: folder, draw: async () => null },
  });
  return (url: string, question: Omit<Question, 'url'> = {}) =>
    ask(server, { url, ...question });
}
