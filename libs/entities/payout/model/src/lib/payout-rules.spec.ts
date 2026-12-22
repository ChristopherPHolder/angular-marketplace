import type { Payout } from './payout';
import {
  canPayoutBecome,
  feeShare,
  isPayoutOpen,
  nextPayoutStatuses,
  payoutAmount,
} from './payout-rules';

const payout: Payout = {
  id: 'demo:1',
  status: 'scheduled',
  reference: 'U-2201',
  sellerId: 'demo:1',
  sellerName: 'Somebody',
  gross: { amount: 100, currency: 'EUR' },
  fees: { amount: 4, currency: 'EUR' },
  amount: { amount: 90, currency: 'EUR' },
  orders: 1,
  accountText: 'Account ending in 204',
  speed: 'standard',
  from: '2026-03-09T12:00:00Z',
  to: '2026-03-09T12:00:00Z',
  createdAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Payout> = {}): Payout => ({
  ...payout,
  ...changes,
});

describe('the rules of a payout', () => {
  it('goes from scheduled only where it may', () => {
    const one = create({ status: 'scheduled' });

    expect(nextPayoutStatuses(one)).toEqual(['sent', 'held', 'cancelled']);
    expect(canPayoutBecome(one, 'sent')).toBe(true);
    expect(canPayoutBecome(one, 'paid')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPayoutOpen(create({ status: 'scheduled' }))).toBe(true);
    expect(isPayoutOpen(create({ status: 'paid' }))).toBe(false);
  });

  it('takes the fees off', () => {
    const sales = {
      gross: { amount: 200, currency: 'EUR' },
      fees: { amount: 13.1, currency: 'EUR' },
    };

    expect(payoutAmount(sales)).toEqual({ amount: 186.9, currency: 'EUR' });
    expect(feeShare(sales)).toBe(6.6);
  });
});
