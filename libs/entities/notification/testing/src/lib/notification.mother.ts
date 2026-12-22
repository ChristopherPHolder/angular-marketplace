import type { Notification } from '@marketplace/entities/notification/model';

/**
 * Believable notifications, the same every time. Say only what the test is about:
 * `notificationMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const notificationMother = {
  build: (changes: Partial<Notification> = {}): Notification => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Notification> = {},
  ): readonly Notification[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): Notification {
  return {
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
    topic: pick(
      ['offer.accepted', 'listing.price-dropped', 'order.shipped'],
      n,
    ),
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
  };
}
