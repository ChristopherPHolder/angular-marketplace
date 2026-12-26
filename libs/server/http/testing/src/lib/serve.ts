import { Effect, Layer, Logger, ManagedRuntime, Scope } from 'effect';
import {
  HttpEffect,
  HttpRouter,
  HttpServer,
  HttpServerRequest,
} from 'effect/http';
import { onTestFinished } from 'vitest';
import { unknownAddresses } from '@marketplace/server/http';

/** A server without a port. Whoever has it can ask it things, and look inside. */
export interface TestServer<Services> {
  readonly fetch: (request: Request) => Promise<Response>;
  /** Does something with what the server is made of. */
  readonly run: <A, E>(effect: Effect.Effect<A, E, Services>) => Promise<A>;
  /** The same for what doesn't have to wait for anything. */
  readonly runSync: <A, E>(effect: Effect.Effect<A, E, Services>) => A;
  readonly close: () => Promise<void>;
}

/** What answering over HTTP needs, whatever is asked. */
export type HttpServices =
  | HttpRouter.HttpRouter
  | Layer.Success<typeof HttpServer.layerServices>;

/**
 * Makes routes run, with everything they need. It closes after the test, and
 * says nothing: what a test wants to know about, it asks for.
 */
export const serve: typeof serveAll = async (routes, services) => {
  const server = await serveAll(routes, services);
  onTestFinished(server.close);
  return server;
};

/** The same for all tests of a file. Whoever starts it closes it. */
export async function serveAll<
  Services,
  Wanted = never,
  E = never,
  /** What the routes keep to themselves, where a test wants to look inside. */
  Own = never,
>(
  routes: Layer.Layer<Own, E, Services | HttpServices | Wanted>,
  services: Layer.Layer<Services, E, HttpServices | Wanted>,
): Promise<TestServer<Services | Own>> {
  const runtime = ManagedRuntime.make(
    // Its parts are types nobody knows yet, so nothing could tell what is left.
    // @effect-diagnostics-next-line unsafeEffectTypeAssertion:off
    Layer.mergeAll(routes, unknownAddresses).pipe(
      Layer.provideMerge(services),
      Layer.provideMerge(HttpServer.layerServices),
      Layer.provideMerge(HttpRouter.layer),
      Layer.provideMerge(Logger.layer([])),
    ) as Layer.Layer<Services | Own | HttpServices, E>,
  );
  const close = () => runtime.dispose();
  const answer = await runtime.runPromise(
    Effect.map(HttpRouter.HttpRouter, (router) => router.asHttpEffect()),
  );
  const context = await runtime.context();
  const fetch = HttpEffect.toWebHandlerWith<
    Services | Own | HttpServices,
    HttpServerRequest.HttpServerRequest | Scope.Scope,
    never
  >(context)(answer);
  return {
    fetch: (request) => fetch(request),
    run: (effect) => runtime.runPromise(effect),
    runSync: (effect) => runtime.runSync(effect),
    close,
  };
}
