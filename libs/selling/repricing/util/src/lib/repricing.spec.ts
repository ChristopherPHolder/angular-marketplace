import type { Listing } from '@marketplace/entities/listing/model';
import { MarketPrice, marketPrices } from './market-price';
import {
  endingAt,
  priceByRule,
  priceByRules,
  priceChange,
  suggestedPrice,
  suggestionsFor,
} from './new-price';
import { PricingRule, newRule, ruleProblem } from './pricing-rule';
import { priceOverTime, simulate } from './simulation';

const NOW = new Date('2026-05-29T12:00:00Z');
const euros = (amount: number) => ({ amount, currency: 'EUR' });
const listing = {
  id: 'demo:1',
  title: 'Harbour lamp',
  status: 'live',
  saleMode: 'fixed-price',
  bids: 0,
  categoryId: 'demo:lamps',
  sellerId: 'demo:kicks',
  price: euros(100),
  publishedAt: '2026-05-01T12:00:00Z',
  views: 100,
  favorites: 0,
} as Partial<Listing> as Listing;
const market: MarketPrice = { low: 70, middle: 90, high: 120, count: 8 };
const rule: PricingRule = { ...newRule('r1'), name: 'Follow' };

describe('market prices', () => {
  const others = [80, 90, 100].map((amount) => ({
    ...listing,
    sellerId: 'demo:other',
    price: euros(amount),
  }));

  it('is the middle of what others ask, without one’s own', () => {
    expect(marketPrices([...others, listing], 'demo:kicks')).toEqual({
      'demo:lamps': { low: 85, middle: 90, high: 95, count: 3 },
    });
  });

  it('knows nothing from two of them', () => {
    expect(marketPrices(others.slice(1), 'demo:kicks')).toEqual({});
  });
});

describe('a price by rule', () => {
  it.each([
    ['match', 90],
    ['below', 86],
    ['above', 95],
  ] as const)('can %s the others', (goal, amount) => {
    expect(priceByRule({ ...rule, goal }, listing, market, NOW)).toMatchObject({
      amount,
    });
  });

  it('gets cheaper with each week, counted from the first price', () => {
    const ages: PricingRule = { ...rule, goal: 'ages', percent: 10, floor: 10 };
    const once = priceByRule(ages, listing, undefined, NOW);
    const changed = { ...listing, ...priceChange(listing, once?.amount ?? 0) };

    expect(once).toMatchObject({
      amount: 66,
      reason: { values: { weeks: 4 } },
    });
    expect(priceByRule(ages, changed, undefined, NOW)).toBeUndefined();
  });

  it('never goes below what the seller allows', () => {
    expect(
      priceByRule(rule, listing, { ...market, middle: 20 }, NOW),
    ).toMatchObject({ amount: 80, isAtLimit: true });
  });

  it('leaves auctions and other categories alone', () => {
    expect(
      priceByRule(rule, { ...listing, bids: 2 }, market, NOW),
    ).toBeUndefined();
    expect(
      priceByRule({ ...rule, categoryId: 'demo:cars' }, listing, market, NOW),
    ).toBeUndefined();
  });

  it('listens to the first rule that is on', () => {
    const rules = [
      { ...rule, id: 'off', active: false },
      { ...rule, id: 'first', goal: 'below' as const },
      { ...rule, id: 'second' },
    ];

    expect(
      priceByRules(rules, listing, { 'demo:lamps': market }, NOW),
    ).toMatchObject({ amount: 86, rule: { id: 'first' } });
  });

  it.each([
    [87.4, 'whole', 87],
    [87.4, 'nine', 89],
    [87.4, 'any', 87.4],
    [0.8, 'whole', 0.8],
  ] as const)(
    'writes %d with the ending “%s” as %d',
    (amount, ending, written) => {
      expect(endingAt(amount, ending)).toBe(written);
    },
  );
});

describe('suggestions', () => {
  it('says when something is too expensive, and doesn’t jump', () => {
    expect(
      suggestedPrice({ ...listing, price: euros(200) }, market),
    ).toMatchObject({ amount: 160, reason: { values: { percent: 122 } } });
  });

  it('says when somebody gives money away', () => {
    expect(
      suggestedPrice({ ...listing, price: euros(60), favorites: 9 }, market),
    ).toMatchObject({ amount: 72 });
  });

  it('leaves to rules what rules look after', () => {
    const dear = { ...listing, price: euros(200) };
    const prices = { 'demo:lamps': market };

    expect(suggestionsFor([dear, listing], prices)).toMatchObject([
      { listing: { price: euros(200) } },
    ]);
    expect(suggestionsFor([dear], prices, [rule])).toEqual([]);
    expect(
      suggestionsFor([dear], prices, [{ ...rule, active: false }]),
    ).toHaveLength(1);
  });

  it('is quiet when the price is fine', () => {
    expect(suggestedPrice({ ...listing, price: euros(92) }, market)).toBe(
      undefined,
    );
  });
});

describe('the change of a listing', () => {
  it('keeps the price from before, also after a second step', () => {
    const once = { ...listing, ...priceChange(listing, 90) };

    expect(once.previousPrice).toEqual(euros(100));
    expect(priceChange(once, 80).previousPrice).toEqual(euros(100));
  });

  it('is no discount any more once it costs as much again', () => {
    const reduced = { ...listing, price: euros(80), previousPrice: euros(100) };

    expect(priceChange(reduced, 110)).toEqual({
      price: euros(110),
      previousPrice: euros(110),
    });
  });
});

describe('simulation', () => {
  it('adds up what a rule would do', () => {
    const cheap = { ...listing, id: 'demo:2', price: euros(85) };

    expect(
      simulate(rule, [cheap, listing], { 'demo:lamps': market }, NOW),
    ).toMatchObject({
      lines: [{ listing: { id: 'demo:1' } }, { listing: { id: 'demo:2' } }],
      cheaper: 1,
      dearer: 1,
      same: 0,
      before: 185,
      after: 180,
    });
  });

  it('looks weeks ahead, down to the lowest price', () => {
    const ages: PricingRule = { ...rule, goal: 'ages', percent: 10 };
    const fresh = { ...listing, publishedAt: NOW.toISOString() };

    const prices = priceOverTime(ages, fresh, {}, { now: NOW, weeks: 4 });

    expect(prices.map(({ amount }) => amount)).toEqual([100, 90, 81, 80, 80]);
  });
});

describe('what a rule needs', () => {
  it.each([
    ['a name', { name: '' }],
    ['its own name', { id: 'other' }],
    ['a percentage', { goal: 'below' as const, percent: 0 }],
    ['a lowest price', { floor: 0 }],
  ])('is %s', (_, changes) => {
    expect(ruleProblem({ ...rule, ...changes }, [rule])).toEqual(
      expect.any(String),
    );
  });
});
