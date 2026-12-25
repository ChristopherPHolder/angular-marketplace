import type { Payment } from './payment';
import { isPaymentRisky, refundableAmount } from './payment-rules';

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
const create = (changes: Partial<Payment> = {}): Payment => ({
  ...payment,
  ...changes,
});

describe('the rules of a payment', () => {
  it('only gives back what is left', () => {
    const amount = { amount: 50, currency: 'EUR' };
    const refunded = { amount: 19.9, currency: 'EUR' };

    expect(
      refundableAmount(create({ status: 'partly-refunded', amount, refunded }))
        .amount,
    ).toBe(30.1);
    expect(refundableAmount(create({ status: 'pending', amount })).amount).toBe(
      0,
    );
  });

  it('points out the risky ones', () => {
    expect(isPaymentRisky({ risk: 80 })).toBe(true);
    expect(isPaymentRisky({ risk: 10 })).toBe(false);
  });
});
