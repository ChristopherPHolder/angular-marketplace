import { salesPace } from './sales-pace';

const NOW = new Date('2026-03-09T12:00:00Z');
const EVENT = { capacity: 100, startsAt: '2026-05-08T20:00:00Z' };

describe(salesPace, () => {
  it('adds up day by day, also days without a sale', () => {
    const { days } = salesPace(
      soldOn('2026-03-06', '2026-03-06', '2026-03-08'),
      EVENT,
      NOW,
    );

    expect(days.map(({ total }) => total)).toEqual([2, 2, 3, 3]);
  });

  it('leaves out what was given back or isn’t paid', () => {
    const tickets = [
      ...soldOn('2026-03-08'),
      { status: 'cancelled', bookedAt: '2026-03-08' } as const,
      { status: 'reserved', bookedAt: '2026-03-08' } as const,
    ];

    expect(salesPace(tickets, EVENT, NOW).lastWeek).toBe(1);
  });

  it('says when it is full if it goes on like this', () => {
    const tickets = soldOn(...Array<string>(30).fill('2026-03-08'));

    // 70 left at 30 a week.
    expect(salesPace(tickets, EVENT, NOW).fullOn).toBe('2026-03-26');
  });

  it('promises nothing when it would be too late', () => {
    expect(salesPace(soldOn('2026-03-08'), EVENT, NOW).fullOn).toBeUndefined();
  });

  it('has nothing to show before the first ticket', () => {
    expect(salesPace([], EVENT, NOW)).toEqual({ days: [], lastWeek: 0 });
  });

  function soldOn(...days: readonly string[]) {
    return days.map((day) => ({
      status: 'valid' as const,
      bookedAt: `${day}T10:00:00Z`,
    }));
  }
});
