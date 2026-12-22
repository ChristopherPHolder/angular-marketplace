import type { Notification } from './notification';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_STATUSES,
  NOTIFICATION_TONE_OPTIONS,
} from './notification-options';
import { moment, object, oneOf, text } from './readers';

const read = object<Notification>(
  {
    id: text,
    status: oneOf(NOTIFICATION_STATUSES),
    title: text,
    text: text,
    topic: text,
    recipientId: text,
    recipientName: text,
    tone: oneOf(NOTIFICATION_TONE_OPTIONS),
    channel: oneOf(NOTIFICATION_CHANNEL_OPTIONS),
    sentAt: moment,
  },
  {
    link: text,
    readAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readNotification(value: unknown): Notification | undefined {
  return read(value);
}
