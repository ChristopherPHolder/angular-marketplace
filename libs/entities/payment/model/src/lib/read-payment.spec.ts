import { readPayment } from './read-payment';
import { paymentWords, selectPayments } from './select-payments';
import type { Payment } from './payment';

const payment: Payment = {
  id: 'demo:1',
  status: 'pending',
  reference: 'P-88120',
  payerId: 'demo:1',
  payerName: 'Somebody',
  purpose: 'order',
  amount: { amount: 10, currency: 'EUR' },
  method: 'card',
  methodText: 'Card ending in 4242',
  risk: 0,
  createdAt: '2026-03-09T12:00:00Z',
};

describe(readPayment, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPayment({ ...payment, surprise: true })).toEqual(payment);
  });

  it('refuses it without reference', () => {
    expect(readPayment({ ...payment, reference: undefined })).toBeUndefined();
    expect(readPayment({ ...payment, status: 'made-up' })).toBeUndefined();
    expect(readPayment('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPayment({ ...payment, refunded: Symbol() })).toEqual(payment);
  });
});

describe(selectPayments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...payment, id: `demo:${id}` }));
    const all = [payment, ...others];

    expect(paymentWords(payment)).toContain('P-88120');
    expect(
      selectPayments(all, { text: 'p-88120', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPayments(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPayments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
