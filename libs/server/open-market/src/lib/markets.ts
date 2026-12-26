import { Context, Effect, Layer, Schema } from 'effect';
import { HttpRouter, HttpServerRequest } from 'effect/http';
import { HttpApiMiddleware } from 'effect/http-api';
import { NotFound, refusals } from '@marketplace/server/http';
import { MarketDefinition } from '@marketplace/server/markets';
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
        const running = new Map<string, OpenMarket>();
        const open = (definition: MarketDefinition) =>
          openMarket(definition, options).pipe(
            Effect.provideService(KeptData, storage),
            Effect.tap((market) =>
              Effect.sync(() => void running.set(market.name, market)),
            ),
          );
        yield* Effect.forEach(definitions, open, { discard: true });
        return Markets.of({
          all: Effect.sync(() => [...running.values()]),
          find: (name) => Effect.sync(() => running.get(name)),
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

/** For everything below `/markets/:market`. */
export class InMarket extends HttpApiMiddleware.Service<
  InMarket,
  { provides: CurrentMarket }
>()('marketplace/server/open-market/InMarket', { error: refusals }) {
  static readonly layer = Layer.effect(
    InMarket,
    Effect.gen(function* () {
      const markets = yield* Markets;
      return InMarket.of((endpoint) =>
        Effect.gen(function* () {
          const market = yield* markets.find(yield* marketInAddress);
          if (!market) return yield* noMarket();
          return yield* Effect.provideService(endpoint, CurrentMarket, market);
        }),
      );
    }),
  );
}

/** Where somebody says they are, for addresses without a market. No proof of anything. */
export const marketOfVisitor = Effect.gen(function* () {
  const { headers } = yield* HttpServerRequest.HttpServerRequest;
  const markets = yield* Markets;
  return yield* markets.find(headers['x-market'] ?? '');
});
