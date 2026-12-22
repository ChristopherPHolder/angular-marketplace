import { Order } from '@marketplace/entities/order/model';
import { byMonth } from './by-month';

describe(byMonth, () => {
  it('keeps the order things came in', () => {
    const months = byMonth([
      order({ id: 'demo:3', placedAt: '2026-03-02T09:00:00Z' }),
      order({ id: 'demo:2', placedAt: '2026-02-20T09:00:00Z' }),
      order({ id: 'demo:1', placedAt: '2026-02-01T09:00:00Z' }),
    ]);

    expect(
      months.map(({ month, orders }) => [month, orders.map(({ id }) => id)]),
    ).toEqual([
      ['2026-03', ['demo:3']],
      ['2026-02', ['demo:2', 'demo:1']],
    ]);
  });

  it('leaves out what somebody got their money back for', () => {
    const [march] = byMonth([
      order({ total: { amount: 20.1, currency: 'EUR' } }),
      order({ total: { amount: 5.2, currency: 'EUR' } }),
      order({ status: 'cancelled' }),
      order({ status: 'returned' }),
    ]);

    expect(march.spent).toEqual({ amount: 25.3, currency: 'EUR' });
  });

  it('has nothing to say about nothing', () => {
    expect(byMonth([])).toEqual([]);
  });

  function order(changes: Partial<Order>): Order {
    return {
      status: 'delivered',
      placedAt: '2026-03-02T09:00:00Z',
      total: { amount: 100, currency: 'EUR' },
      ...changes,
    } as Order;
  }
});
