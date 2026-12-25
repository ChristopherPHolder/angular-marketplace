import type { Notification } from './notification';

export function unreadCount(
  notifications: readonly Pick<Notification, 'status'>[],
): number {
  return notifications.filter(({ status }) => status === 'unread').length;
}

/** For an inbox with a heading per day, today first. */
export function notificationsByDay(
  notifications: readonly Notification[],
): readonly {
  readonly day: string;
  readonly notifications: readonly Notification[];
}[] {
  const days = new Map<string, Notification[]>();
  for (const one of [...notifications].sort((a, b) =>
    b.sentAt.localeCompare(a.sentAt),
  )) {
    const day = one.sentAt.slice(0, 10);
    days.set(day, [...(days.get(day) ?? []), one]);
  }
  return [...days].map(([day, ofDay]) => ({ day, notifications: ofDay }));
}
