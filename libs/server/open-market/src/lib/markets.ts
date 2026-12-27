import { Context, Effect, Layer, Schema } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { HttpRouter, HttpServerRequest } from 'effect/http';
import { HttpApiMiddleware } from 'effect/http-api';
import { NotFound, StaysUp, refusals } from '@marketplace/server/http';
import { MarketDefinition } from '@marketplace/server/markets';
import { CurrentVisitor, can } from '@marketplace/server/session';
import { KeptData } from '@marketplace/server/storage';
import { OpenMarket, OpenMarketOptions, openMarket } from './open-market';

/** Every market on this server. */
export class Markets extends Context.Service<
  Markets,
  {
    readonly all: Effect.Effect<readonly OpenMarket[]>;
    readonly find: (name: string) => Effect.Effect<OpenMarket | undefined>;
    /** Makes another one run. */
    readonly open: (definition: MarketDefinition) => Effect.Effect<OpenMarket>;
  }
>()('marketplace/server/open-market/Markets') {
  static readonly layer = ({
    definitions,
    ...options
  }: OpenMarketOptions & {
    /** Those that are there from the start. */
    readonly definitions: readonly MarketDefinition[];
  }) =>
    Layer.effect(
      Markets,
      Effect.gen(function* () {
        const storage = yield* KeptData;
        /** In the order they were given, or opened. */
        const running = new Map<string, Effect.Effect<OpenMarket>>();
        const open = (definition: MarketDefinition) =>
          openMarket(definition, options).pipe(
            Effect.provideService(KeptData, storage),
            Effect.tap((market) =>
              Effect.sync(
                () => void running.set(market.name, Effect.succeed(market)),
              ),
            ),
          );
        for (const definition of definitions) {
          const { market } = mergeConfiguration(
            definition.preset.configuration,
            definition.configuration,
          );
          running.set(market, yield* Effect.cached(open(definition)));
        }
        // A server that stays opens them all at the start. One that answers a
        // single request opens the market somebody asks for, and so doesn't
        // read what the others keep.
        if (yield* StaysUp) {
          yield* Effect.all([...running.values()], { discard: true });
        }
        return Markets.of({
          all: Effect.suspend(() => Effect.all([...running.values()])),
          find: (name) => running.get(name) ?? Effect.undefined,
          open,
        });
      }),
    );
}

/** The market in the address. Only below `/markets/:market`. */
export class CurrentMarket extends Context.Service<CurrentMarket, OpenMarket>()(
  'marketplace/server/open-market/CurrentMarket',
) {}

/** For the `params` of every endpoint below `/markets/:market`. */
export const inMarket = { market: Schema.String };

/** The name in the address, before anybody has read the rest of it. */
export const marketInAddress = Effect.map(
  HttpRouter.RouteContext,
  ({ params }) => params['market'] ?? '',
);

export const noMarket = () =>
  new NotFound({ message: "This market doesn't exist" });

/** Who gets into a market before it is open. */
export const SEES_UNOPENED = 'studio.markets.view';

/**
 * Fails for whoever asks about a market that isn't open yet, unless they run
 * markets. To everybody else it doesn't exist.
 */
export const letIn = Effect.fnUntraced(function* (market: {
  readonly isOpen: Effect.Effect<boolean>;
}) {
  if (yield* market.isOpen) return;
  if (!can(yield* CurrentVisitor, SEES_UNOPENED)) return yield* noMarket();
});

/**
 * For everything below `/markets/:market`. A market that somebody is still
 * setting up is there for its staff, and for nobody else. Add it before
 * `FromVisitor`, which says who asks.
 */
export class InMarket extends HttpApiMiddleware.Service<
  InMarket,
  { provides: CurrentMarket; requires: CurrentVisitor }
>()('marketplace/server/open-market/InMarket', { error: refusals }) {
  static readonly layer = Layer.effect(
    InMarket,
    Effect.gen(function* () {
      const markets = yield* Markets;
      return InMarket.of((endpoint) =>
        Effect.gen(function* () {
          const market = yield* markets.find(yield* marketInAddress);
          if (!market) return yield* noMarket();
          yield* letIn(market);
          return yield* Effect.provideService(endpoint, CurrentMarket, market);
        }),
      );
    }),
  );
}

/**
 * Where somebody says they are, for addresses without a market: our pages
 * with a header, and a browser that chose one for the site with its cookie.
 * No proof of anything.
 */
export const marketOfVisitor = Effect.gen(function* () {
  const { headers, cookies } = yield* HttpServerRequest.HttpServerRequest;
  const markets = yield* Markets;
  return yield* markets.find(headers['x-market'] ?? cookies['market'] ?? '');
});
