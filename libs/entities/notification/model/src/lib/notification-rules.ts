import type { Notification } from './notification';
import type { NotificationStatus } from './notification-options';

/** What to call one, in a list or a page title. */
export function notificationTitle(notification: Notification): string {
  return notification.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<NotificationStatus, readonly NotificationStatus[]>
> = {
  unread: ['read', 'archived'],
  read: ['unread', 'archived'],
  archived: ['read'],
};

const OPEN: readonly NotificationStatus[] = ['unread'];

export function nextNotificationStatuses({
  status,
}: Pick<Notification, 'status'>): readonly NotificationStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canNotificationBecome(
  { status }: Pick<Notification, 'status'>,
  next: NotificationStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isNotificationOpen({
  status,
}: Pick<Notification, 'status'>): boolean {
  return OPEN.includes(status);
}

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
