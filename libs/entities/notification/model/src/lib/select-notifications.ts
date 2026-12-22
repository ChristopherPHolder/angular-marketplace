import type { ListRequest, Page } from '@marketplace/core/api/util';
import { searchWithin } from '@marketplace/core/search/util';
import type { Notification } from './notification';

/** The newest or highest first, unless asked otherwise. */
export const STANDARD_NOTIFICATION_SORT = '-sentAt';

/** The words one is found by. */
export function notificationWords(notification: Notification): string {
  return [notification.title, notification.text, notification.topic]
    .filter(Boolean)
    .join(' ');
}

/**
 * Answers a request from a list that is already here: words, exact filters,
 * order and pages. Sources and fakes share it, so they agree.
 */
export function selectNotifications(
  notifications: readonly Notification[],
  {
    text = '',
    sort = STANDARD_NOTIFICATION_SORT,
    page = 1,
    pageSize = 24,
    filters = {},
  }: ListRequest = {},
): Page<Notification> {
  const { items, total } = searchWithin(
    notifications,
    {
      text,
      sort,
      page,
      filters: Object.fromEntries(
        Object.entries(filters).map(([name, value]) => [name, [value]]),
      ),
    },
    {
      text: notificationWords,
      values: (notification) => ({ ...notification }),
      pageSize,
    },
  );
  return { items, total, page, pageSize };
}
