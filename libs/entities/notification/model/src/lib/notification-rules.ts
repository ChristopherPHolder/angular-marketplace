import type { Notification } from './notification';

/** What people remember it by, the newest first. */
export const NOTIFICATION_TIMES = [
  { name: 'today', label: 'Today', isRecent: true },
  { name: 'yesterday', label: 'Yesterday', isRecent: true },
  { name: 'this-week', label: 'In the last seven days', isRecent: false },
  { name: 'before', label: 'Before that', isRecent: false },
] as const;

export type NotificationTime = (typeof NOTIFICATION_TIMES)[number];

export interface NotificationsOfTime {
  readonly time: NotificationTime;
  readonly notifications: readonly Notification[];
}

const DAYS_OF_WEEK = 7;

/** For an inbox with headings, the last one first. Times without any are left out. */
export function notificationsByTime(
  notifications: readonly Notification[],
  now = new Date(),
): readonly NotificationsOfTime[] {
  const sorted = notifications.toSorted((one, other) =>
    other.sentAt.localeCompare(one.sentAt),
  );
  return NOTIFICATION_TIMES.map((time) => ({
    time,
    notifications: sorted.filter(
      ({ sentAt }) => timeOf(new Date(sentAt), now) === time.name,
    ),
  })).filter(({ notifications: some }) => some.length > 0);
}

function timeOf(sent: Date, now: Date): NotificationTime['name'] {
  // Midnight where whoever reads it is. Days can have 23 hours.
  const startOf = (daysAgo: number) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
  if (sent >= startOf(0)) return 'today';
  if (sent >= startOf(1)) return 'yesterday';
  return sent >= startOf(DAYS_OF_WEEK) ? 'this-week' : 'before';
}
