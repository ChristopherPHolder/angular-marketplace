import type { AreaMarket } from '@marketplace/server/plugins';
import type { PricingRule } from '@marketplace/selling/repricing/util';
import { MANAGE_PRICES, PricingRules } from './pricing-rules';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const NOW = new Date('2026-05-29T12:00:00Z');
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
  it('changes prices in the name of whoever set it up', async () => {
    const { market, changed } = openMarket();
    const rules = new PricingRules();
    rules.keep(market, 'demo:kicks', { rules: [follow], personId: 'demo:ben' });

    await expect(rules.applyAll(market, NOW)).resolves.toBe(1);

    expect(changed).toEqual([
      {
        id: 'demo:lamp',
        changes: { price: euros(80), previousPrice: euros(100) },
        by: 'Ben',
      },
    ]);
  });

  it('stops once that person may no longer change prices', async () => {
    const { market, changed } = openMarket({ permissions: [] });
    const rules = new PricingRules();
    rules.keep(market, 'demo:kicks', { rules: [follow], personId: 'demo:ben' });

    await rules.applyAll(market, NOW);

    expect(changed).toEqual([]);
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
      data: {
        all: async (_: string, { filters = {} } = {}) =>
          items.filter((item) =>
            Object.entries(filters).every(
              ([name, value]) => item[name as keyof typeof item] === value,
            ),
          ),
        change: async (
          _: string,
          id: string,
          changes: object,
          by: { user?: { name: string } },
        ) => changed.push({ id, changes, by: by.user?.name }),
      },
      people: {
        find: async (id: string) => ({
          id,
          name: 'Ben',
          sellerId: 'demo:kicks',
          permissions,
        }),
      },
    } as unknown as AreaMarket;
    return { market, changed };
  }
});
