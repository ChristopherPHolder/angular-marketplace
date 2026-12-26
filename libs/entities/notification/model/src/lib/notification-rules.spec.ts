import type { Notification } from './notification';
import { notificationsByTime } from './notification-rules';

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

describe(notificationsByTime, () => {
  it('puts them under when they came, the last one first', () => {
    const now = new Date(2026, 2, 9, 10, 0);
    const sent = {
      long: new Date(2026, 1, 27, 9, 0),
      early: new Date(2026, 2, 9, 0, 5),
      late: new Date(2026, 2, 8, 23, 55),
      now,
      lastMonday: new Date(2026, 2, 2, 8, 0),
    };

    const all = Object.entries(sent).map(([id, at]) => ({
      ...notification,
      id,
      sentAt: at.toISOString(),
    }));

    expect(
      notificationsByTime(all, now).map(({ time, notifications }) => [
        time.name,
        notifications.map(({ id }) => id),
      ]),
    ).toEqual([
      ['today', ['now', 'early']],
      ['yesterday', ['late']],
      ['this-week', ['lastMonday']],
      ['before', ['long']],
    ]);
  });
});
