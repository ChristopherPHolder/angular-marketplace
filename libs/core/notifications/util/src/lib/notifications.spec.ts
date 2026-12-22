import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Notifications } from './notifications';

describe(Notifications, () => {
  it('shows a message where the market wants it', () => {
    const { notifications } = createNotifications();

    notifications.push({ topic: 'bid.lost', text: 'Somebody bid more' });

    expect(notifications.open()).toMatchObject([
      { text: 'Somebody bid more', show: 'banner' },
    ]);
  });

  it('shows a toast when the market has no rule', () => {
    const { notifications } = createNotifications();

    notifications.push({ topic: 'bag.added', text: 'Added' });

    expect(notifications.open()).toMatchObject([{ show: 'toast' }]);
  });

  it('gives each topic its own messages', () => {
    const { notifications } = createNotifications();
    const bids = notifications.about('bid.lost');

    notifications.push({ topic: 'bag.added', text: 'Added' });
    notifications.push({ topic: 'bid.lost', text: 'Somebody bid more' });

    expect(bids()).toMatchObject([{ topic: 'bid.lost' }]);
  });

  it('forgets a dismissed message', () => {
    const { notifications } = createNotifications();
    notifications.push({ topic: 'bag.added', text: 'Added' });

    notifications.dismiss(1);

    expect(notifications.open()).toEqual([]);
  });

  function createNotifications() {
    TestBed.inject(MarketStore).use(
      mergeConfiguration({
        notifications: [{ topic: 'bid.lost', show: 'banner' }],
      }),
    );
    return { notifications: TestBed.inject(Notifications) };
  }
});
