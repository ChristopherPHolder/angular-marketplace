import { Context, Effect, Layer } from 'effect';
import { HttpServerRequest } from 'effect/http';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { Unavailable } from '@marketplace/server/http';
import {
  Markets,
  OpenMarket,
  marketOfVisitor,
} from '@marketplace/server/open-market';

/** Who says who people are, in each market. */
export class Authentication extends Context.Service<
  Authentication,
  {
    /** Nothing for somebody who is in none, such as in the studio. */
    readonly market: Effect.Effect<
      OpenMarket | undefined,
      never,
      HttpServerRequest.HttpServerRequest
    >;
    /** Without a market, the accounts of the first one count. */
    readonly sourceOf: (
      market: string | undefined,
    ) => Effect.Effect<AuthenticationSource, Unavailable>;
  }
>()('marketplace/server/sign-in/Authentication') {
  static readonly layer = Layer.effect(
    Authentication,
    Effect.gen(function* () {
      const markets = yield* Markets;
      return Authentication.of({
        market: Effect.provideService(marketOfVisitor, Markets, markets),
        sourceOf: Effect.fnUntraced(function* (name) {
          const market =
            (yield* markets.find(name ?? '')) ?? (yield* markets.all)[0];
          const source =
            market?.data.service<AuthenticationSource>('authentication');
          if (!source) {
            return yield* new Unavailable({
              message: 'Nobody can sign in right now',
            });
          }
          return source;
        }),
      });
    }),
  );
}
