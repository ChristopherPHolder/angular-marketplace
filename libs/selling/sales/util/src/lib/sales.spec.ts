import type { Order } from '@marketplace/entities/order/model';
import { pickListOf } from './pick-list';
import { saleMoneyOf } from './sale-money';
import { inWeeks, salesOver } from './sales-over-time';
import { byUrgency, isLate, sendBy } from './send-by';
import { stageOf, statusesOf } from './work-stages';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const NOW = new Date('2026-05-14T12:00:00Z');

function sale(changes: Partial<Order> = {}): Order {
  return {
    id: 'demo:1',
    status: 'paid',
    number: 'A-1',
    buyerId: 'demo:1',
    buyerName: 'Ada Field',
    sellerId: 'demo:1',
    sellerName: 'Harbour Supply',
    lines: [
      {
        listingId: 'demo:7',
        listingName: 'Lamp',
        quantity: 1,
        price: euros(40),
      },
    ],
    subtotal: euros(40),
    delivery: euros(5),
    tax: euros(7.5),
    total: euros(45),
    addressId: 'demo:1',
    addressName: 'Home',
    deliveryMode: 'parcel',
    placedAt: '2026-05-14T08:00:00Z',
    ...changes,
  };
}

describe(sendBy, () => {
  it('doesn’t count a Sunday', () => {
    // A Saturday, so Monday and Tuesday are the two days.
    const placedAt = '2026-05-16T08:00:00.000Z';

    expect(sendBy({ status: 'paid', placedAt })).toBe(
      '2026-05-19T08:00:00.000Z',
    );
  });

  it('asks nobody to hurry before it is paid, or after it left', () => {
    const { placedAt } = sale();

    expect(sendBy({ status: 'placed', placedAt })).toBeUndefined();
    expect(sendBy({ status: 'shipped', placedAt })).toBeUndefined();
  });

  it('puts the most urgent first', () => {
    const old = sale({ id: 'demo:2', placedAt: '2026-05-04T08:00:00Z' });
    const unpaid = sale({ id: 'demo:3', status: 'placed' });

    const [first, second, last] = byUrgency([unpaid, sale(), old]);

    expect([first, second, last].map(({ order }) => order.id)).toEqual([
      'demo:2',
      'demo:1',
      'demo:3',
    ]);
    expect(isLate(first.by, NOW)).toBe(true);
    expect(isLate(second.by, NOW)).toBe(false);
  });
});

describe(pickListOf, () => {
  it('takes the same thing from the shelf once', () => {
    const lamps = { ...sale().lines[0], quantity: 2 };
    const [thing, ...others] = pickListOf([
      sale(),
      sale({ number: 'A-2', lines: [lamps] }),
    ]);

    expect(others).toEqual([]);
    expect(thing).toMatchObject({
      name: 'Lamp',
      quantity: 3,
      goesTo: [
        { number: 'A-1', quantity: 1 },
        { number: 'A-2', quantity: 2 },
      ],
    });
  });
});

describe(saleMoneyOf, () => {
  it.each([
    ['placed', undefined, 'waiting'],
    ['shipped', undefined, 'held'],
    ['delivered', '2026-05-13T08:00:00Z', 'held'],
    ['delivered', '2026-05-04T08:00:00Z', 'released'],
    ['cancelled', undefined, 'back'],
  ] as const)('%s, arrived %s: %s', (status, arrivedAt, state) => {
    const money = saleMoneyOf(sale({ status }), { now: NOW, arrivedAt });

    expect(money.state).toBe(state);
  });
});

describe(salesOver, () => {
  const orders = [
    sale(),
    sale({ placedAt: '2026-05-12T08:00:00Z', subtotal: euros(60) }),
    sale({ placedAt: '2026-05-06T08:00:00Z', subtotal: euros(50) }),
    sale({ status: 'cancelled', subtotal: euros(900) }),
  ];

  it('has every day, also the quiet ones, and nothing that was cancelled', () => {
    const { days, amount } = salesOver(orders, 7, NOW);

    expect(days).toHaveLength(7);
    expect(days.at(-1)).toEqual({ day: '2026-05-14', amount: 40, orders: 1 });
    expect(days.at(-2)?.orders).toBe(0);
    expect(amount).toBe(100);
  });

  it('compares with the days before', () => {
    expect(salesOver(orders, 7, NOW).change).toBe(1);
    expect(salesOver(orders, 90, NOW).change).toBeUndefined();
  });

  it('puts long periods into weeks, and loses nothing', () => {
    const { days } = salesOver(orders, 90, NOW);
    const weeks = inWeeks(days);

    expect(weeks).toHaveLength(13);
    expect(weeks.reduce((sum, { amount }) => sum + amount, 0)).toBe(150);
  });
});

describe(stageOf, () => {
  it('knows what somebody has to do', () => {
    expect(stageOf(sale()).name).toBe('to-pack');
    expect(statusesOf('to-pack')).toBe('paid,preparing');
    expect(statusesOf('nonsense').split(',')).toHaveLength(8);
  });
});
