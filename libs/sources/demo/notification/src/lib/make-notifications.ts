import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Notification } from '@marketplace/entities/notification/model';

/** Without what is worked out each time: names that follow from the rest. */
export type NotificationRecord = Omit<Notification, 'recipientName'>;

const NEWS = [
  [
    'Your offer was accepted',
    'You have 48 hours to pay.',
    'offer.accepted',
    'success',
    'purchase/offers/my-offers',
  ],
  [
    'The price went down',
    'Something you saved costs less now.',
    'listing.price-dropped',
    'neutral',
    'discovery/saved',
  ],
  [
    'Your parcel arrives today',
    'Somebody should be at home.',
    'order.shipped',
    'neutral',
    'orders/history',
  ],
  [
    'Somebody bids more than you',
    'You have until tonight.',
    'bid.outbid',
    'warning',
    'purchase/auctions/my-bids',
  ],
  [
    'A new message',
    'It is about something you sell.',
    'message.received',
    'neutral',
    'communication/messages',
  ],
  [
    'Your payment didn’t work',
    'Try another card, we keep it for a day.',
    'payment.failed',
    'danger',
    'purchase/payments',
  ],
  [
    'Somebody wrote a review',
    'Say thank you, or set something straight.',
    'review.published',
    'success',
    'selling/reputation',
  ],
] as const;

/** Notifications on the first day, the same ones every time the server starts. */
export function makeNotifications(
  demo: DemoMarket,
  chance: Chance,
): readonly NotificationRecord[] {
  return count(100, (number) => {
    const [title, text, topic, tone, link] = NEWS[number % NEWS.length];
    const days = chance.mostlyLow(0.02, 40);
    const status =
      days < 3
        ? chance.weighted({ unread: 3, read: 1 })
        : chance.weighted({ read: 5, archived: 1, unread: 1 });
    return {
      id: `demo:${number}`,
      title,
      text,
      topic,
      tone,
      link,
      status,
      // Most of them for the three people somebody can sign in as.
      recipientId: chance.happens(0.7)
        ? `demo:${chance.between(1, 3)}`
        : demo.world.somebody(chance).id,
      channel: chance.weighted({
        inbox: 6,
        email: 2,
        push: 1,
        'text-message': 1,
      }),
      sentAt: demo.at(-days),
      readAt: status === 'unread' ? undefined : demo.at(-days * 0.8),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
