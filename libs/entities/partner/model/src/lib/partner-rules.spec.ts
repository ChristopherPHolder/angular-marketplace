import type { Partner } from './partner';
import { owedTo, partnerProblem } from './partner-rules';

const partner: Partner = {
  id: 'demo:1',
  status: 'applied',
  name: 'Lantern Studio',
  kind: 'affiliate',
  level: 'registered',
  userId: 'demo:1',
  userName: 'Somebody',
  city: 'Eastmere',
  country: 'AT',
  about: 'Eight people who set up shops and stay until it runs.',
  joinedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Partner> = {}): Partner => ({
  ...partner,
  ...changes,
});

describe('the rules of a partner', () => {
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('owes them what was not paid yet', () => {
    expect(owedTo({ earned: euros(120), paid: euros(100) })).toEqual(euros(20));
    expect(partnerProblem(create({ commission: 60 }))).toBe(
      'A share is between 0 and 50 percent',
    );
  });
});
