import { Order } from '@marketplace/entities/order/model';
import { warrantiesOf, warrantyMonthsLeft } from './warranty';

const PRICE = { amount: 100, currency: 'EUR' };

/** Only what matters here; the rest is any order. */
const orderWith = (changes: Partial<Order>): Order => ({
  id: 'demo:1',
  status: 'delivered',
  number: '1024',
  buyerId: 'demo:1',
  buyerName: 'Ada Buyer',
  sellerId: 'demo:2',
  sellerName: 'Milo Hart',
  lines: [
    {
      listingId: 'demo:3',
      listingName: 'Oak table',
      quantity: 1,
      price: PRICE,
    },
  ],
  subtotal: PRICE,
  delivery: PRICE,
  tax: PRICE,
  total: PRICE,
  addressId: 'demo:1',
  addressName: 'Home',
  deliveryMode: 'parcel',
  placedAt: '2026-12-01T09:00:00Z',
  ...changes,
});

const now = new Date('2026-12-22T10:00:00Z');
const arrived = (id: string, day: string) =>
  orderWith({
    id,
    status: 'delivered',
    deliveryMode: 'parcel',
    expectedAt: `${day}T09:00:00Z`,
  });

describe(warrantiesOf, () => {
  it('has what ends next on top, and what is over at the end', () => {
    const warranties = warrantiesOf(
      [
        arrived('over', '2024-11-02'),
        arrived('covered', '2026-06-01'),
        arrived('soon', '2025-01-15'),
      ],
      now,
    );

    expect(warranties.map(({ orderId, state }) => [orderId, state])).toEqual([
      ['soon', 'soon'],
      ['covered', 'covered'],
      ['over', 'over'],
    ]);
    expect(warranties[0]).toMatchObject({
      until: '2027-01-15',
      monthsLeft: 1,
    });
  });

  it('leaves out what has nothing to break, or never came', () => {
    const order = arrived('one', '2026-06-01');

    expect(
      warrantiesOf(
        [
          { ...order, deliveryMode: 'digital' },
          { ...order, status: 'shipped' },
          { ...order, status: 'returned' },
        ],
        now,
      ),
    ).toEqual([]);
  });
});

describe(warrantyMonthsLeft, () => {
  it('counts down two years from the day it arrived', () => {
    expect(warrantyMonthsLeft(arrived('one', '2026-12-22'), now)).toBe(24);
    expect(warrantyMonthsLeft(arrived('one', '2020-01-01'), now)).toBe(0);
    expect(
      warrantyMonthsLeft(
        { ...arrived('one', '2026-12-22'), status: 'cancelled' },
        now,
      ),
    ).toBeUndefined();
  });
});
