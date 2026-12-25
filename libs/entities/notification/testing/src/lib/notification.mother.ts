import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Notification } from '@marketplace/entities/notification/model';

/** Believable notifications, the same every time. In a list every one is different. */
export const notificationMother = motherOf<Notification>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['unread', 'read', 'archived'] as const, n),
  title: numbered(
    [
      'Your offer was accepted',
      'The price went down',
      'Your parcel arrives today',
    ],
    n,
  ),
  text: pick(
    [
      'You have 48 hours to pay.',
      'Something you saved costs less now.',
      'Somebody should be at home.',
    ],
    n,
  ),
  topic: pick(['offer.accepted', 'listing.price-dropped', 'order.shipped'], n),
  recipientId: `demo:${(n % 7) + 1}`,
  recipientName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  tone: pick(['neutral', 'success', 'warning', 'danger'] as const, n),
  channel: pick(['inbox', 'email', 'push', 'text-message'] as const, n),
  link:
    n % 4 === 3
      ? undefined
      : pick(['orders/history', 'purchase/offers/my-offers'], n),
  sentAt: daysFromStart(between(-40, 0, n)),
  readAt: n % 4 === 3 ? undefined : daysFromStart(between(-10, 0, n)),
}));
