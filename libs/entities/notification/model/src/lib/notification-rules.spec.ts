import type { Notification } from './notification';
import {
  canNotificationBecome,
  isNotificationOpen,
  nextNotificationStatuses,
  notificationsByDay,
  unreadCount,
} from './notification-rules';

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
const create = (changes: Partial<Notification> = {}): Notification => ({
  ...notification,
  ...changes,
});

describe('the rules of a notification', () => {
  it('goes from unread only where it may', () => {
    const one = create({ status: 'unread' });

    expect(nextNotificationStatuses(one)).toEqual(['read', 'archived']);
    expect(canNotificationBecome(one, 'read')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isNotificationOpen(create({ status: 'unread' }))).toBe(true);
    expect(isNotificationOpen(create({ status: 'read' }))).toBe(false);
  });

  it('counts what is new', () => {
    expect(unreadCount([{ status: 'unread' }, { status: 'read' }])).toBe(1);
  });

  it('puts them under their day, the last one first', () => {
    const notifications = [
      create({ id: 'demo:1', sentAt: '2026-03-08T12:00:00Z' }),
      create({ id: 'demo:2', sentAt: '2026-03-09T09:00:00Z' }),
      create({ id: 'demo:3', sentAt: '2026-03-09T12:00:00Z' }),
    ];

    expect(
      notificationsByDay(notifications).map(({ day, notifications: all }) => [
        day,
        all.map(({ id }) => id),
      ]),
    ).toEqual([
      ['2026-03-09', ['demo:3', 'demo:2']],
      ['2026-03-08', ['demo:1']],
    ]);
  });
});
