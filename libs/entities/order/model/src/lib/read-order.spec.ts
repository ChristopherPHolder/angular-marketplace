import { readOrder } from './read-order';
import { orderWords, selectOrders } from './select-orders';
import type { Order } from './order';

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

describe(readOrder, () => {
  it('reads what we send, and nothing else', () => {
    expect(readOrder({ ...order, surprise: true })).toEqual(order);
  });

  it('refuses it without number', () => {
    expect(readOrder({ ...order, number: undefined })).toBeUndefined();
    expect(readOrder({ ...order, status: 'made-up' })).toBeUndefined();
    expect(readOrder('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readOrder({ ...order, note: Symbol() })).toEqual(order);
  });
});

describe(selectOrders, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...order, id: `demo:${id}` }));
    const all = [order, ...others];

    expect(orderWords(order)).toContain('A-10234');
    expect(
      selectOrders(all, { text: 'a-10234', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectOrders(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectOrders(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
