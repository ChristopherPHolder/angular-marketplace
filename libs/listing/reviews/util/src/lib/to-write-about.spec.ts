import { toWriteAbout } from './to-write-about';

describe(toWriteAbout, () => {
  it('lists what arrived and has no review yet, each thing once', () => {
    const orders = [
      order('2026-01-01T00:00:00Z', ['demo:1', 'demo:2']),
      order('2026-03-01T00:00:00Z', ['demo:3', 'demo:1']),
      order('2026-04-01T00:00:00Z', ['demo:4'], 'shipped'),
    ];

    const left = toWriteAbout(orders, [{ listingId: 'demo:2' }]);

    expect(left.map(({ listingId }) => listingId)).toEqual([
      'demo:3',
      'demo:1',
    ]);
  });

  const order = (
    placedAt: string,
    listings: readonly string[],
    status: 'delivered' | 'shipped' = 'delivered',
  ) => ({
    status,
    placedAt,
    lines: listings.map((listingId) => ({
      listingId,
      listingName: listingId,
      quantity: 1,
      price: { amount: 10, currency: 'EUR' },
    })),
  });
});
