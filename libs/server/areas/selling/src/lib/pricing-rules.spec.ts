import { it } from '@effect/vitest';
import { Effect, Layer } from 'effect';
import { TestClock } from 'effect/testing';
import { KeptData } from '@marketplace/server/storage';
import { AreaMarket, AreaMarkets } from '@marketplace/server/plugins';
import type { PricingRule } from '@marketplace/selling/repricing/util';
import { MANAGE_PRICES, PricingRules } from './pricing-rules';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const NOW = Date.parse('2026-05-29T12:00:00Z');
const listing = (id: string, sellerId: string, amount: number) => ({
  id,
  sellerId,
  status: 'live',
  saleMode: 'fixed-price',
  bids: 0,
  categoryId: 'demo:lamps',
  price: euros(amount),
  publishedAt: '2026-05-01T12:00:00Z',
});
const follow: PricingRule = {
  id: 'r1',
  name: 'Follow',
  active: true,
  goal: 'match',
  percent: 5,
  floor: 50,
  ceiling: 110,
  ending: 'whole',
};

describe(PricingRules, () => {
  it.effect('changes prices in the name of whoever set it up', () => {
    const { market, changed, layer } = openMarket();
    return Effect.gen(function* () {
      yield* TestClock.setTime(NOW);
      const rules = yield* PricingRules;
      yield* rules.keep(market, 'demo:kicks', {
        rules: [follow],
        personId: 'demo:ben',
      });

      expect(yield* rules.applyAll(market)).toBe(1);

      expect(changed).toEqual([
        {
          id: 'demo:lamp',
          changes: { price: euros(80), previousPrice: euros(100) },
          by: 'Ben',
        },
      ]);
    }).pipe(Effect.provide(layer));
  });

  it.effect('stops once that person may no longer change prices', () => {
    const { market, changed, layer } = openMarket({ permissions: [] });
    return Effect.gen(function* () {
      yield* TestClock.setTime(NOW);
      const rules = yield* PricingRules;
      yield* rules.keep(market, 'demo:kicks', {
        rules: [follow],
        personId: 'demo:ben',
      });

      yield* rules.applyAll(market);

      expect(changed).toEqual([]);
    }).pipe(Effect.provide(layer));
  });

  /** Only what the rules use of a market. */
  function openMarket({ permissions = [MANAGE_PRICES] } = {}) {
    const items = [
      listing('demo:lamp', 'demo:kicks', 100),
      ...[70, 80, 90].map((amount) =>
        listing(`demo:${amount}`, 'demo:other', amount),
      ),
    ];
    const changed: unknown[] = [];
    const market = {
      name: 'sneakers',
      data: {
        all: (_: string, { filters = {} } = {}) =>
          Effect.succeed(
            items.filter((item) =>
              Object.entries(filters).every(
                ([name, value]) => item[name as keyof typeof item] === value,
              ),
            ),
          ),
        change: (
          _: string,
          id: string,
          changes: object,
          by: { user?: { name: string } },
        ) =>
          Effect.sync(() => changed.push({ id, changes, by: by.user?.name })),
      },
      people: {
        find: (id: string) =>
          Effect.succeed({
            id,
            name: 'Ben',
            sellerId: 'demo:kicks',
            permissions,
          }),
      },
    } as unknown as AreaMarket;
    const layer = PricingRules.layer.pipe(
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
