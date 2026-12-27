import { NodeHttpServer } from '@effect/platform-node';
import { Effect, Layer, Logger, ManagedRuntime } from 'effect';
import { HttpServer } from 'effect/http';
import { onTestFinished } from 'vitest';
import { serve, serveAll } from '@marketplace/server/http/testing';
import { KeptData } from '@marketplace/server/storage';
import { MarketplaceOptions, marketplace } from '../create-server';
import { listen } from '../listen';

/** With the files of this computer. */
const withoutPort = (options: MarketplaceOptions) =>
  marketplace(options).pipe(Layer.provide(NodeHttpServer.layerHttpServices));

/** The real server without a port. It closes after the test. */
export const startServer = (
  options: MarketplaceOptions,
  kept = KeptData.layerMemory,
) => serve(withoutPort(options), kept);

/** The same for all tests of a file. */
export const startServerForAll = (options: MarketplaceOptions) =>
  serveAll(withoutPort(options), KeptData.layerMemory);

/** On a port, for what only happens over a real connection. */
export async function startServerOnPort(options: MarketplaceOptions) {
  const runtime = ManagedRuntime.make(
    listen(marketplace(options).pipe(Layer.provide(KeptData.layerMemory)), {
      port: 0,
      host: '127.0.0.1',
    }).pipe(Layer.provide(Logger.layer([]))),
  );
  const close = () => runtime.dispose();
  onTestFinished(close);
  const origin = await runtime.runPromise(
    Effect.map(HttpServer.HttpServer, ({ address }) =>
      HttpServer.formatAddress(address),
    ),
  );
  return {
    fetch: (request: Request) => {
      const { pathname, search } = new URL(request.url);
      return fetch(new Request(`${origin}${pathname}${search}`, request));
    },
    close,
  };
}
