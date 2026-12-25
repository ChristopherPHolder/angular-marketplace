// @vitest-environment node
import { Effect, Layer, Logger } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { NotFound } from '@marketplace/server/http';
import { AreaMarket } from './area-market';
import { AreaMarkets, forEachMarket, lookAfterMarkets } from './area-markets';

const [sneakers, homes] = ['sneakers', 'homes'].map(
  (name) => ({ name }) as AreaMarket,
);
const markets = Layer.succeed(AreaMarkets, {
  all: Effect.succeed([sneakers, homes]),
  named: (name) => {
    const found = [sneakers, homes].find((one) => one.name === name);
    return found ? Effect.succeed(found) : new NotFound();
  },
});

describe(forEachMarket, () => {
  it.effect('remembers something for each market, and mixes nothing up', () =>
    Effect.gen(function* () {
      const busyIn = yield* forEachMarket(() =>
        Effect.sync(() => new Set<string>()),
      );

      (yield* busyIn(sneakers)).add('demo:1');

      expect([...(yield* busyIn(sneakers))]).toEqual(['demo:1']);
      expect([...(yield* busyIn(homes))]).toEqual([]);
    }).pipe(Effect.provide(markets)),
  );
});

describe(lookAfterMarkets, () => {
  it.effect('goes on with the others when one goes wrong, and comes back', () =>
    Effect.gen(function* () {
      const looked: string[] = [];
      const looking = lookAfterMarkets({
        every: '1 minute',
        what: 'something',
        look: ({ name }) => {
          looked.push(name);
          return Effect.die(new Error('Broken'));
        },
      });
      yield* Layer.build(looking);
      expect(looked).toEqual([]);

      yield* TestClock.adjust('2 minutes');

      expect(looked).toEqual(['sneakers', 'homes', 'sneakers', 'homes']);
    }).pipe(Effect.provide([markets, Logger.layer([])])),
  );
});
