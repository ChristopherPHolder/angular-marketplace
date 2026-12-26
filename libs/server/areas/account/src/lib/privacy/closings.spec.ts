// @vitest-environment node
import { it } from '@effect/vitest';
import { Effect, Layer } from 'effect';
import { TestClock } from 'effect/testing';
import { KeptData } from '@marketplace/server/storage';
import { AreaMarket, AreaMarkets } from '@marketplace/server/plugins';
import { Closings } from './closings';

describe(Closings, () => {
  it.effect('closes an account once nobody can come back any more', () => {
    const { market, changed, layer } = createMarket();
    return Effect.gen(function* () {
      const closings = yield* Closings;
      yield* closings.ask(market, 'demo:ada', {});

      yield* TestClock.adjust('29 days');
      yield* closings.closeDue(market);
      expect(changed).toEqual([]);

      yield* TestClock.adjust('1 day');
      yield* closings.closeDue(market);
      expect(changed).toEqual([
        [
          'user',
          'demo:ada',
          { status: 'closed' },
          { user: { id: 'demo:ada' } },
        ],
      ]);
      expect(yield* closings.of(market, 'demo:ada')).toBeUndefined();
    }).pipe(Effect.provide(layer));
  });

  it.effect('keeps the first day when somebody asks twice', () => {
    const { market, layer } = createMarket();
    return Effect.gen(function* () {
      const closings = yield* Closings;
      const first = yield* closings.ask(market, 'demo:ada', {});
      yield* TestClock.adjust('5 days');

      expect(
        yield* closings.ask(market, 'demo:ada', { reason: 'other' }),
      ).toEqual(first);
    }).pipe(Effect.provide(layer));
  });

  it.effect('keeps an account that was wanted back', () => {
    const { market, changed, layer } = createMarket();
    return Effect.gen(function* () {
      const closings = yield* Closings;
      yield* closings.ask(market, 'demo:ada', {});

      yield* closings.takeBack(market, 'demo:ada');
      yield* TestClock.adjust('31 days');
      yield* closings.closeDue(market);

      expect(changed).toEqual([]);
    }).pipe(Effect.provide(layer));
  });

  /** Only what closing an account uses of a market. */
  function createMarket() {
    const changed: unknown[] = [];
    const market = {
      name: 'sneakers',
      people: { find: (id: string) => Effect.succeed({ id }) },
      data: {
        change: (...change: unknown[]) =>
          Effect.sync(() => changed.push(change)),
      },
    } as unknown as AreaMarket;
    const layer = Closings.layer.pipe(
      Layer.provide(
        Layer.succeed(AreaMarkets, {
          all: Effect.succeed([market]),
          named: () => Effect.succeed(market),
        }),
      ),
      Layer.provide(KeptData.layerMemory),
    );
    return { market, changed, layer };
  }
});
