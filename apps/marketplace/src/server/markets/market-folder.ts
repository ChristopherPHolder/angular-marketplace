import fastifyStatic from '@fastify/static';
import type { Redirect } from '@marketplace/core/configuration/util';
import type { FastifyInstance } from 'fastify';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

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
