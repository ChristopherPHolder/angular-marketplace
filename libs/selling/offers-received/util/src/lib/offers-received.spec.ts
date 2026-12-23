import type { Offer } from '@marketplace/entities/offer/model';
import { byListing } from './by-listing';
import { counterIdeas, counterProblem } from './counter';
import { priceLine } from './price-line';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const prices = (offered: number, asked: number) => ({
  amount: euros(offered),
  askingPrice: euros(asked),
});

describe(counterIdeas, () => {
  it('stays between both prices, in round numbers', () => {
    expect(
      counterIdeas(prices(610, 890)).map(({ amount }) => amount.amount),
    ).toEqual([680, 750, 835]);
  });

  it('has nothing to add when they are as good as the same', () => {
    expect(counterIdeas(prices(99, 100))).toEqual([]);
    expect(counterIdeas(prices(120, 100))).toEqual([]);
  });

  it('never says the same twice', () => {
    expect(counterIdeas(prices(98, 100))).toHaveLength(1);
  });
});

describe(counterProblem, () => {
  it.each([
    [null, 'Say how much you want'],
    [80, 'They offer that already. Accept it.'],
    [130, 'That is more than your own price'],
    [110, undefined],
  ])('%s: %s', (wanted, problem) => {
    expect(counterProblem(prices(80, 120), wanted)).toBe(problem);
  });
});

describe(priceLine, () => {
  it('puts every price in its place', () => {
    const marks = priceLine(
      { id: 'demo:1', ...prices(50, 100) },
      {
        others: [
          { id: 'demo:1', amount: euros(50) },
          { id: 'demo:2', amount: euros(75) },
        ],
      },
    );

    expect(marks).toEqual([
      { kind: 'others', amount: 75, at: 50 },
      { kind: 'asked', amount: 100, at: 91.7 },
      { kind: 'offered', amount: 50, at: 8.3 },
    ]);
  });

  it('copes with one price only', () => {
    for (const { at } of priceLine({ id: 'demo:1', ...prices(100, 100) }))
      expect(at).toBe(50);
  });
});

describe(byListing, () => {
  it('compares what people offer for the same thing, the most urgent first', () => {
    const groups = byListing([
      offer('demo:1', 'Chair', 40, 3),
      offer('demo:2', 'Lamp', 20, 1),
      offer('demo:3', 'Chair', 55, 2),
    ]);

    expect(groups.map(({ name }) => name)).toEqual(['Lamp', 'Chair']);
    expect(groups[1].offers.map(({ id }) => id)).toEqual(['demo:3', 'demo:1']);
  });

  function offer(id: string, name: string, amount: number, days: number) {
    return {
      id,
      status: 'open',
      listingId: name,
      listingName: name,
      amount: euros(amount),
      askingPrice: euros(60),
      expiresAt: new Date(Date.now() + days * 86_400_000).toISOString(),
    } as Offer;
  }
});
