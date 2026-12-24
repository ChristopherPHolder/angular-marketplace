import fastifyStatic from '@fastify/static';
import type { Redirect } from '@marketplace/core/configuration/util';
import type { OwnRecords } from '@marketplace/sources/demo/connection';
import type { FastifyInstance } from 'fastify';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * What a market of your own starts with: `boats/listings.json` and the like,
 * next to `boats.json`. Without that folder its world is made up.
 */
export function recordsIn(
  folder: string | undefined,
): (market: string) => OwnRecords | undefined {
  return (market) => {
    const own = folder && join(folder, market);
    if (!own || !existsSync(join(own, 'listings.json'))) return undefined;
    const read = (name: string) =>
      JSON.parse(readFileSync(join(own, `${name}.json`), 'utf8'));
    const maybe = (name: string) =>
      existsSync(join(own, `${name}.json`)) ? read(name) : [];
    return {
      listings: read('listings'),
      sellers: read('sellers'),
      categories: read('categories'),
      guides: maybe('guides'),
      pages: maybe('pages'),
      towns: maybe('towns'),
    };
  };
}

/**
 * Where the site it was copied from had things: `boats/addresses.json`. Apart
 * from the configuration, which every browser gets.
 */
export function oldAddressesIn(
  folder: string | undefined,
  market: string,
): readonly Redirect[] {
  const file = folder && join(folder, market, 'addresses.json');
  return file && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
}

/** Pictures and the like, from `boats/files` at `/market-files/boats/`. */
export function serveMarketFiles(app: FastifyInstance, folder?: string): void {
  if (!folder || !existsSync(folder)) return;
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const files = resolve(folder, entry.name, 'files');
    if (!entry.isDirectory() || !existsSync(files)) continue;
    app.register(fastifyStatic, {
      root: files,
      prefix: `/market-files/${entry.name}/`,
      decorateReply: false,
      index: false,
      maxAge: '1d',
    });
  }
}
