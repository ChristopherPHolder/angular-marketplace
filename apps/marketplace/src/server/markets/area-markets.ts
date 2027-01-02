import { Effect, Layer } from 'effect';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { OnServer } from '@marketplace/core/sources/util';
import { makeEntityWriter } from '@marketplace/server/entities';
import { LiveHub, tellPerson } from '@marketplace/server/live';
import {
  Markets,
  OpenMarket,
  noMarket,
  ChangeChecks,
  EntityChanges,
} from '@marketplace/server/open-market';
import {
  AreaMarket,
  AreaMarkets,
  MarketChanges,
  WishChecks,
} from '@marketplace/server/plugins';
import { Person, Sessions, toSessionUser } from '@marketplace/server/session';

/** What the areas get of a market. It writes the way a page does, so nobody misses it. */
export const makeAreaMarket = Effect.gen(function* () {
  const hub = yield* LiveHub;
  const sessions = yield* Sessions;
  const write = yield* makeEntityWriter;
  const checks = yield* ChangeChecks;

  return (market: OpenMarket): AreaMarket => {
    const { name, configuration, isOpen, audit, data } = market;
    const accounts = () =>
      data.service<OnServer<AuthenticationSource>>('authentication');
    return {
      name,
      configuration,
      isOpen,
      audit,
      people: {
        find: Effect.fnUntraced(function* (personId) {
          const person: Person | undefined = yield* accounts()?.find?.(
            personId,
          ) ?? Effect.undefined;
          return (
            person && { ...toSessionUser(person), sellerId: person.sellerId }
          );
        }),
        tell: (personId, notification) =>
          tellPerson(personId, notification, market).pipe(
            Effect.provideService(LiveHub, hub),
          ),
        get companies() {
          return accounts()?.companies;
        },
        signOut: Effect.fnUntraced(function* (personId, sellerId) {
          const open = yield* sessions.whereWorkingFor(
            personId,
            sellerId,
            name,
          );
          yield* Effect.forEach(open, ({ id }) => sessions.close(id), {
            discard: true,
          });
        }),
      },
      data: {
        all: (kind, request) => data.all(kind, request),
        find: data.find,
        findOne: data.findOne,
        service: (kind) => data.service(kind),
        create: (kind, draft, visitor) =>
          write.create({ market, kind, visitor }, draft),
        ask: (kind, changes, visitor) =>
          checks.ask({ market, kind, changes, visitor }),
        change: (kind, id, changes, visitor) =>
          Effect.flatMap(data.findOne(kind, id), (before) =>
            write.change({ market, kind, visitor }, before, changes),
          ),
      },
    };
  };
});

/** What an area knows of the server: its markets, and what happens in them. */
export const areaServices = Layer.unwrap(
  Effect.gen(function* () {
    const markets = yield* Markets;
    const changes = yield* EntityChanges;
    const checks = yield* ChangeChecks;
    const areaMarketOf = yield* makeAreaMarket;

    return Layer.mergeAll(
      Layer.succeed(AreaMarkets, {
        all: Effect.map(markets.all, (all) => all.map(areaMarketOf)),
        named: Effect.fnUntraced(function* (name) {
          const market = yield* markets.find(name);
          return market ? areaMarketOf(market) : yield* noMarket();
        }),
      }),
      Layer.succeed(MarketChanges, {
        listen: (hear, { atOnce = false } = {}) =>
          changes.listen(
            ({ market, visitor, ...change }) =>
              hear({ ...change, by: visitor }, areaMarketOf(market)),
            { when: atOnce ? 'at-once' : 'later' },
          ),
      }),
      Layer.succeed(WishChecks, {
        add: (kind, check) =>
          checks.add(kind, ({ market, visitor, ...wish }) =>
            check({ ...wish, by: visitor }, areaMarketOf(market)),
          ),
      }),
    );
  }),
);
