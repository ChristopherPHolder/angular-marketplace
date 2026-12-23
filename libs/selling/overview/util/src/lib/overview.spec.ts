import type { Order } from '@marketplace/entities/order/model';
import { openTasks } from './seller-tasks';
import { greetingAt, todayOf } from './today';

const NOW = new Date(2026, 4, 28, 14, 0);
const sold = (
  amount: number,
  daysAgo: number,
  hour = 10,
  status: Order['status'] = 'paid',
) => {
  const placed = new Date(NOW);
  placed.setDate(placed.getDate() - daysAgo);
  placed.setHours(hour);
  return {
    id: `demo:${amount}`,
    status,
    subtotal: { amount, currency: 'EUR' },
    placedAt: placed.toISOString(),
  } as Order;
};

describe('what a seller has to do', () => {
  it('starts with what costs most when it waits', () => {
    expect(
      openTasks({ draft: 3, pack: 2, return: 1, offer: 0 }).map(
        ({ kind, count }) => [kind, count],
      ),
    ).toEqual([
      ['return', 1],
      ['pack', 2],
      ['draft', 3],
    ]);
  });
});

describe('today', () => {
  it('adds up what was paid today', () => {
    expect(
      todayOf([sold(50, 0), sold(30, 0), sold(99, 0, 9, 'cancelled')], NOW),
    ).toMatchObject({ amount: 80, orders: 2, latest: { id: 'demo:50' } });
  });

  it('compares with the same weekday until the same hour', () => {
    const { usual } = todayOf(
      [sold(100, 7), sold(60, 14), sold(500, 7, 20), sold(500, 6)],
      NOW,
    );

    expect(usual).toBe(40);
  });

  it('says nothing about usual without any week before', () => {
    expect(todayOf([sold(50, 0)], NOW).usual).toBeUndefined();
  });

  it('greets by the time of day', () => {
    expect(greetingAt(new Date(2026, 4, 28, 8))).toBe('Good morning, {name}');
    expect(greetingAt(new Date(2026, 4, 28, 20))).toBe('Good evening, {name}');
  });
});
