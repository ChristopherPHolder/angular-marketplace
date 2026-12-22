import { boughtBefore, isDueAgain } from './bought-before';

type Past = Parameters<typeof boughtBefore>[0][number];

describe(boughtBefore, () => {
  it('has everything once, with what is bought most often on top', () => {
    const bought = boughtBefore([
      order('2026-01-01', ['demo:1', 1], ['demo:2', 2]),
      order('2026-02-10', ['demo:2', 3]),
    ]);

    expect(bought).toMatchObject([
      { listingId: 'demo:2', orders: 2, pieces: 5, everyDays: 40 },
      { listingId: 'demo:1', orders: 1, pieces: 1, everyDays: undefined },
    ]);
  });

  it('remembers how it was the last time', () => {
    const [bought] = boughtBefore([
      order('2026-01-01', ['demo:2', 2]),
      order('2026-02-10', ['demo:2', 3]),
    ]);

    expect(bought.last.quantity).toBe(3);
    expect(bought.lastAt).toBe('2026-02-10T09:00:00Z');
  });

  it('forgets what was cancelled or sent back', () => {
    const cancelled = order('2026-01-01', ['demo:1', 1]);

    expect(
      boughtBefore([
        { ...cancelled, status: 'cancelled' },
        { ...cancelled, status: 'returned' },
      ]),
    ).toEqual([]);
  });

  function order(
    day: string,
    ...lines: readonly (readonly [string, number])[]
  ): Past {
    return {
      status: 'delivered',
      placedAt: `${day}T09:00:00Z`,
      lines: lines.map(([listingId, quantity]) => ({
        listingId,
        quantity,
        listingName: 'Lamp',
        price: { amount: 20, currency: 'EUR' },
      })),
    };
  }
});

describe(isDueAgain, () => {
  const now = new Date('2026-03-09T12:00:00Z');

  it('waits as long as somebody usually does', () => {
    expect(isDueAgain({ lastAt: '2026-02-01', everyDays: 30 }, now)).toBe(true);
    expect(isDueAgain({ lastAt: '2026-03-01', everyDays: 30 }, now)).toBe(
      false,
    );
  });

  it('knows nothing after one order', () => {
    expect(isDueAgain({ lastAt: '2020-01-01' }, now)).toBe(false);
  });
});
