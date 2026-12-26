import { feeShare, payoutAmount } from './payout-rules';

describe('the rules of a payout', () => {
  it('takes the fees off', () => {
    const sales = {
      gross: { amount: 200, currency: 'EUR' },
      fees: { amount: 13.1, currency: 'EUR' },
    };

    expect(payoutAmount(sales)).toEqual({ amount: 186.9, currency: 'EUR' });
    expect(feeShare(sales)).toBe(6.6);
  });
});
