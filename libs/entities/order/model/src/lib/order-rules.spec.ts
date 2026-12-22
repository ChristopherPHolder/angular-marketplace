import type { Order } from './order';
import {
  canCancelOrder,
  canOrderBecome,
  canReturnOrder,
  isOrderOpen,
  nextOrderStatuses,
  orderItemCount,
  orderSubtotal,
} from './order-rules';

const order: Order = {
  id: 'demo:1',
  status: 'placed',
  number: 'A-10234',
  buyerId: 'demo:1',
  buyerName: 'Somebody',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  lines: [
    {
      listingId: 'demo:1',
      listingName: 'Somebody',
      quantity: 1,
      price: { amount: 10, currency: 'EUR' },
    },
  ],
  subtotal: { amount: 20, currency: 'EUR' },
  delivery: { amount: 0, currency: 'EUR' },
  tax: { amount: 4, currency: 'EUR' },
  total: { amount: 24, currency: 'EUR' },
  addressId: 'demo:1',
  addressName: 'Somebody',
  deliveryMode: 'parcel',
  placedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Order> = {}): Order => ({
  ...order,
  ...changes,
});

describe('the rules of an order', () => {
  it('goes from placed only where it may', () => {
    const one = create({ status: 'placed' });

    expect(nextOrderStatuses(one)).toEqual(['paid', 'cancelled']);
    expect(canOrderBecome(one, 'paid')).toBe(true);
    expect(canOrderBecome(one, 'preparing')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isOrderOpen(create({ status: 'placed' }))).toBe(true);
    expect(isOrderOpen(create({ status: 'returned' }))).toBe(false);
  });

  it('counts and adds up what is in it', () => {
    const line = {
      listingId: 'demo:1',
      listingName: 'Tent',
      quantity: 2,
      price: { amount: 19.99, currency: 'EUR' },
    };

    expect(orderItemCount({ lines: [line, line] })).toBe(4);
    expect(orderSubtotal([line, line], 'EUR')).toEqual({
      amount: 79.96,
      currency: 'EUR',
    });
  });

  it('can be cancelled until it leaves', () => {
    expect(canCancelOrder(create({ status: 'paid' }))).toBe(true);
    expect(canCancelOrder(create({ status: 'shipped' }))).toBe(false);
  });

  it('can be returned for thirty days', () => {
    const order = create({
      status: 'delivered',
      placedAt: '2026-03-01T12:00:00Z',
    });

    expect(canReturnOrder(order, new Date('2026-03-30T12:00:00Z'))).toBe(true);
    expect(canReturnOrder(order, new Date('2026-04-02T12:00:00Z'))).toBe(false);
    expect(
      canReturnOrder(
        { ...order, deliveryMode: 'digital' },
        new Date('2026-03-10T12:00:00Z'),
      ),
    ).toBe(false);
  });
});
