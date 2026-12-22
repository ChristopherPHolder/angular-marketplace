import { readNotification } from './read-notification';
import { notificationWords, selectNotifications } from './select-notifications';
import type { Notification } from './notification';

const notification: Notification = {
  id: 'demo:1',
  status: 'unread',
  title: 'Your offer was accepted',
  text: 'You have 48 hours to pay.',
  topic: 'offer.accepted',
  recipientId: 'demo:1',
  recipientName: 'Somebody',
  tone: 'neutral',
  channel: 'inbox',
  sentAt: '2026-03-09T12:00:00Z',
};

describe(readNotification, () => {
  it('reads what we send, and nothing else', () => {
    expect(readNotification({ ...notification, surprise: true })).toEqual(
      notification,
    );
  });

  it('refuses it without title', () => {
    expect(
      readNotification({ ...notification, title: undefined }),
    ).toBeUndefined();
    expect(
      readNotification({ ...notification, status: 'made-up' }),
    ).toBeUndefined();
    expect(readNotification('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readNotification({ ...notification, link: Symbol() })).toEqual(
      notification,
    );
  });
});

describe(selectNotifications, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...notification,
      id: `demo:${id}`,
    }));
    const all = [notification, ...others];

    expect(notificationWords(notification)).toContain(
      'Your offer was accepted',
    );
    expect(
      selectNotifications(all, { text: 'your', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectNotifications(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectNotifications(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
