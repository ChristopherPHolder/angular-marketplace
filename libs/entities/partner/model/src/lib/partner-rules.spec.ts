import type { Partner } from './partner';
import {
  canPartnerBecome,
  isPartnerOpen,
  nextPartnerStatuses,
  owedTo,
  partnerProblem,
} from './partner-rules';

const partner: Partner = {
  id: 'demo:1',
  status: 'applied',
  name: 'Lantern Studio',
  kind: 'affiliate',
  level: 'registered',
  userId: 'demo:1',
  userName: 'Somebody',
  email: 'ada@mail.invalid',
  city: 'Eastmere',
  country: 'AT',
  about: 'Eight people who set up shops and stay until it runs.',
  commission: 2,
  orders: 0,
  earned: { amount: 0, currency: 'EUR' },
  paid: { amount: 0, currency: 'EUR' },
  joinedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Partner> = {}): Partner => ({
  ...partner,
  ...changes,
});

describe('the rules of a partner', () => {
  it('goes from applied only where it may', () => {
    const one = create({ status: 'applied' });

    expect(nextPartnerStatuses(one)).toEqual(['active', 'declined']);
    expect(canPartnerBecome(one, 'active')).toBe(true);
    expect(canPartnerBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPartnerOpen(create({ status: 'applied' }))).toBe(true);
    expect(isPartnerOpen(create({ status: 'ended' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('owes them what was not paid yet', () => {
    expect(owedTo({ earned: euros(120), paid: euros(100) })).toEqual(euros(20));
    expect(partnerProblem(create({ commission: 60 }))).toBe(
      'A share is between 0 and 50 percent',
    );
  });
});
