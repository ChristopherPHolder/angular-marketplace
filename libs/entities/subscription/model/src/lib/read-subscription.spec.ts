import { readSubscription } from './read-subscription';
import { subscriptionWords, selectSubscriptions } from './select-subscriptions';
import type { Subscription } from './subscription';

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

describe(readSubscription, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSubscription({ ...subscription, surprise: true })).toEqual(
      subscription,
    );
  });

  it('refuses it without planId', () => {
    expect(
      readSubscription({ ...subscription, planId: undefined }),
    ).toBeUndefined();
    expect(
      readSubscription({ ...subscription, status: 'made-up' }),
    ).toBeUndefined();
    expect(readSubscription('a text')).toBeUndefined();
  });
});

describe(selectSubscriptions, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...subscription,
      id: `demo:${id}`,
    }));
    const all = [subscription, ...others];

    expect(subscriptionWords(subscription)).toContain('Somebody');
    expect(
      selectSubscriptions(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectSubscriptions(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectSubscriptions(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
