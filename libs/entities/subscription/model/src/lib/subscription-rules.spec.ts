import type { Subscription } from './subscription';
import {
  canSubscriptionBecome,
  isSubscriptionOpen,
  nextSubscriptionStatuses,
  subscriptionProblem,
} from './subscription-rules';

const subscription: Subscription = {
  id: 'demo:1',
  status: 'trial',
  planId: 'demo:1',
  planName: 'Somebody',
  userId: 'demo:1',
  userName: 'Somebody',
  price: { amount: 4, currency: 'EUR' },
  period: 'month',
  quantity: 1,
  nextAt: '2026-03-09T12:00:00Z',
  startedAt: '2026-03-09T12:00:00Z',
  payments: 0,
};
const create = (changes: Partial<Subscription> = {}): Subscription => ({
  ...subscription,
  ...changes,
});

describe('the rules of a subscription', () => {
  it('goes from trial only where it may', () => {
    const one = create({ status: 'trial' });

    expect(nextSubscriptionStatuses(one)).toEqual(['active', 'cancelled']);
    expect(canSubscriptionBecome(one, 'active')).toBe(true);
    expect(canSubscriptionBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSubscriptionOpen(create({ status: 'trial' }))).toBe(true);
    expect(isSubscriptionOpen(create({ status: 'cancelled' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(subscriptionProblem(create({ quantity: 0 }))).toBe(
      'Take at least one',
    );
    expect(subscriptionProblem(create({ quantity: 2 }))).toBeUndefined();
  });
});
