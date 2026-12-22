import type { MessageTemplate } from '@marketplace/entities/message-template/model';

/**
 * Believable messages, the same every time. Say only what the test is about:
 * `messageTemplateMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const messageTemplateMother = {
  build: (changes: Partial<MessageTemplate> = {}): MessageTemplate => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<MessageTemplate> = {},
  ): readonly MessageTemplate[] =>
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

function create(n: number): MessageTemplate {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['active', 'draft', 'review', 'paused', 'archived'] as const,
      n,
    ),
    name: numbered(['Order received', 'Parcel on its way', 'We miss you'], n),
    purpose: pick(['order', 'account', 'reminder', 'news'] as const, n),
    channel: pick(['email', 'push', 'text-message'] as const, n),
    topic: pick(['order.paid', 'order.shipped', 'newsletter'], n),
    subject: pick(['Thank you, {firstName}', 'Your parcel is on its way'], n),
    preview: n % 4 === 3 ? undefined : pick(['We are packing it now.'], n),
    blocks: [
      {
        id: 'b1',
        kind: 'heading' as const,
        title: pick(['Before you start', 'What we found'], n),
        level: 2 as const,
      },
      {
        id: 'b2',
        kind: 'notice' as const,
        tone: 'info' as const,
        title: '',
        text: pick(['Take your time.', 'Ask us anything.'], n),
      },
    ],
    look: {
      width: between(480, 680, n),
      background: pick(['#f3f1ec'], n),
      paper: pick(['#ffffff'], n),
      accent: pick(['#1f4e5f'], n),
      rounded: n % 3 === 0,
    },
    senderName: pick(['Harbour', 'The team at Harbour'], n),
    replyTo: n % 4 === 3 ? undefined : pick(['hello@harbour.invalid'], n),
    language: pick(['en', 'de', 'es'], n),
    ownerId: `demo:${(n % 7) + 1}`,
    ownerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    sent: between(0, 60000, n),
    opened: between(20, 70, n),
    clicked: between(1, 20, n),
    updatedAt: daysFromStart(between(-200, 0, n)),
  };
}
