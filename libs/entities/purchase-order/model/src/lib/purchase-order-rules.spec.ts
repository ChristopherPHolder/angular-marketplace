import type { PurchaseOrder } from './purchase-order';
import {
  canPurchaseOrderBecome,
  isPurchaseOrderLate,
  isPurchaseOrderOpen,
  nextPurchaseOrderStatuses,
  openQuantity,
  purchaseOrderProblem,
  purchaseOrderTotal,
} from './purchase-order-rules';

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
const create = (changes: Partial<PurchaseOrder> = {}): PurchaseOrder => ({
  ...purchaseOrder,
  ...changes,
});

describe('the rules of a purchase order', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextPurchaseOrderStatuses(one)).toEqual(['waiting', 'cancelled']);
    expect(canPurchaseOrderBecome(one, 'waiting')).toBe(true);
    expect(canPurchaseOrderBecome(one, 'approved')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPurchaseOrderOpen(create({ status: 'draft' }))).toBe(true);
    expect(isPurchaseOrderOpen(create({ status: 'received' }))).toBe(false);
  });

  const line = {
    itemId: 'demo:1',
    itemName: 'Lamp',
    quantity: 10,
    received: 0,
    price: { amount: 120, currency: 'EUR' },
  };
  const large = create({
    lines: [line],
    total: { amount: 1200, currency: 'EUR' },
    orderedById: 'demo:3',
  });

  it('adds up', () => {
    expect(purchaseOrderTotal([line, { ...line, quantity: 1 }], 'EUR')).toEqual(
      { amount: 1320, currency: 'EUR' },
    );
  });

  it('needs a second person when it is large', () => {
    expect(purchaseOrderProblem({ ...large, status: 'approved' })).toBe(
      'Somebody has to approve this first',
    );
    expect(
      purchaseOrderProblem({
        ...large,
        status: 'approved',
        approvedById: 'demo:3',
      }),
    ).toBe('Somebody else has to approve it');
    expect(
      purchaseOrderProblem({
        ...large,
        status: 'approved',
        approvedById: 'demo:27',
      }),
    ).toBeUndefined();
  });

  it('keeps its goods once it is approved', () => {
    const approved = {
      ...large,
      status: 'approved' as const,
      approvedById: 'demo:27',
    };
    const more = { ...approved, lines: [{ ...line, quantity: 11 }] };

    expect(purchaseOrderProblem(more, approved)).toBe(
      'The goods can’t change once it is approved',
    );
    expect(
      purchaseOrderProblem(more, { ...approved, status: 'waiting' }),
    ).toBeUndefined();
  });

  it('is received once everything is here, and never more than that', () => {
    const received = {
      ...large,
      status: 'received' as const,
      approvedById: 'demo:27',
    };

    expect(openQuantity(received)).toBe(10);
    expect(purchaseOrderProblem(received)).toBe('Not everything is here yet');
    expect(
      purchaseOrderProblem({ ...received, lines: [{ ...line, received: 10 }] }),
    ).toBeUndefined();
    expect(
      purchaseOrderProblem({ ...received, lines: [{ ...line, received: 11 }] }),
    ).toBe('More arrived than was ordered');
  });

  it('is late while we wait for it', () => {
    const later = new Date('2026-03-10T12:00:00Z');

    expect(isPurchaseOrderLate(create({ status: 'ordered' }), later)).toBe(
      true,
    );
    expect(isPurchaseOrderLate(create({ status: 'received' }), later)).toBe(
      false,
    );
  });
});
