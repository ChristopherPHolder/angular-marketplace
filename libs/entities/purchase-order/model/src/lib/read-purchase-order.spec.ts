import { readPurchaseOrder } from './read-purchase-order';
import {
  purchaseOrderWords,
  selectPurchaseOrders,
} from './select-purchase-orders';
import type { PurchaseOrder } from './purchase-order';

const purchaseOrder: PurchaseOrder = {
  id: 'demo:1',
  status: 'draft',
  number: 'B-6001',
  supplierId: 'demo:1',
  supplierName: 'Somebody',
  orderedById: 'demo:1',
  orderedByName: 'Somebody',
  lines: [
    {
      itemId: 'demo:1',
      itemName: 'Somebody',
      quantity: 5,
      received: 0,
      price: { amount: 4, currency: 'EUR' },
    },
  ],
  total: { amount: 80, currency: 'EUR' },
  expectedAt: '2026-03-09T12:00:00Z',
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readPurchaseOrder, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPurchaseOrder({ ...purchaseOrder, surprise: true })).toEqual(
      purchaseOrder,
    );
  });

  it('refuses it without number', () => {
    expect(
      readPurchaseOrder({ ...purchaseOrder, number: undefined }),
    ).toBeUndefined();
    expect(
      readPurchaseOrder({ ...purchaseOrder, status: 'made-up' }),
    ).toBeUndefined();
    expect(readPurchaseOrder('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPurchaseOrder({ ...purchaseOrder, note: Symbol() })).toEqual(
      purchaseOrder,
    );
  });
});

describe(selectPurchaseOrders, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...purchaseOrder,
      id: `demo:${id}`,
    }));
    const all = [purchaseOrder, ...others];

    expect(purchaseOrderWords(purchaseOrder)).toContain('B-6001');
    expect(
      selectPurchaseOrders(all, { text: 'b-6001', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectPurchaseOrders(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectPurchaseOrders(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
