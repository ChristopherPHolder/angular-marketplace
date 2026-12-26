import { Context, DateTime, Effect, Layer } from 'effect';
import {
  Closing,
  ClosingRequest,
  closingFrom,
  isDue,
} from '@marketplace/account/privacy/util';
import { SourceError } from '@marketplace/core/sources/util';
import { Unavailable } from '@marketplace/server/http';
import {
  AreaMarket,
  forEachMarket,
  lookAfterMarkets,
} from '@marketplace/server/plugins';

type Asked = Closing & ClosingRequest;

/**
 * Accounts that are going to close, by market and person. In memory, like
 * everything the demo keeps.
 */
export class Closings extends Context.Service<
  Closings,
  {
    readonly of: (
      market: AreaMarket,
      personId: string,
    ) => Effect.Effect<Closing | undefined>;
    /** Who asks twice keeps the first day. */
    readonly ask: (
      market: AreaMarket,
      personId: string,
      request: ClosingRequest,
    ) => Effect.Effect<Closing>;
    readonly takeBack: (
      market: AreaMarket,
      personId: string,
    ) => Effect.Effect<void>;
    /** Really closes those whose time is over. */
    readonly closeDue: (
      market: AreaMarket,
    ) => Effect.Effect<void, SourceError | Unavailable>;
  }
>()('marketplace/server/areas/account/Closings') {
  static readonly layer = Layer.effect(
    Closings,
    Effect.gen(function* () {
      const askedIn = yield* forEachMarket(() =>
        Effect.sync(() => new Map<string, Asked>()),
      );
      return Closings.of({
        of: (market, personId) =>
          Effect.map(askedIn(market), (all) => datesOf(all.get(personId))),
        ask: Effect.fn('Closings.ask')(function* (market, personId, request) {
          const now = yield* DateTime.nowAsDate;
          const all = yield* askedIn(market);
          const closing = datesOf(all.get(personId)) ?? closingFrom(now);
          all.set(personId, { ...request, ...closing });
          return closing;
        }),
        takeBack: (market, personId) =>
          Effect.map(askedIn(market), (all) => void all.delete(personId)),
        closeDue: Effect.fn('Closings.closeDue')(function* (market) {
          const all = yield* askedIn(market);
          const now = yield* DateTime.nowAsDate;
          for (const [personId, closing] of all) {
            if (!isDue(closing, now)) continue;
            // It is what they asked for, so the history has it from them.
            const user = yield* market.people.find(personId);
            yield* market.data.change(
              'user',
              personId,
              { status: 'closed' },
              { user },
            );
            all.delete(personId);
          }
        }),
      });
    }),
  );
}

/** What they said about it is not for the page. */
const datesOf = (asked: Asked | undefined): Closing | undefined =>
  asked && { askedAt: asked.askedAt, closesAt: asked.closesAt };

export const closeDueAccounts = Layer.unwrap(
  Effect.map(Closings, ({ closeDue }) =>
    lookAfterMarkets({
      every: '1 hour',
      what: 'accounts that close',
      look: closeDue,
    }),
  ),
);
