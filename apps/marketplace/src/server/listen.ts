import { createServer } from 'node:http';
import { NodeHttpServer } from '@effect/platform-node';
import { Layer } from 'effect';
import { HttpRouter } from 'effect/http';
import { TrustedProxies, behindProxies } from '@marketplace/server/http';
import { LiveHub, connectionsEndFirst } from '@marketplace/server/live';
import { routerConfig } from './create-server';

export interface ListenOptions {
  readonly port: number;
  readonly host: string;
  readonly trustProxy?: TrustedProxies;
}

/** Answers on a port. When it stops, it lets requests finish first. */
export const listen = <E, R>(
  app: Layer.Layer<LiveHub, E, R>,
  { port, host, trustProxy = false }: ListenOptions,
) =>
  connectionsEndFirst.pipe(
    Layer.provide(
      HttpRouter.serve(app, {
        routerConfig,
        middleware: behindProxies(trustProxy),
        disableListenLog: true,
      }),
    ),
    Layer.provideMerge(NodeHttpServer.layer(createServer, { port, host })),
  );
