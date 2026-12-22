import type { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

/**
 * Believable messages, the same every time. Say only what the test is about:
 * `webhookDeliveryMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const webhookDeliveryMother = {
  build: (changes: Partial<WebhookDelivery> = {}): WebhookDelivery => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<WebhookDelivery> = {},
  ): readonly WebhookDelivery[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): WebhookDelivery {
  return {
    id: `demo:${n + 1}`,
    status: pick(['delivered', 'waiting', 'retrying', 'failed'] as const, n),
    webhookId: `demo:${(n % 7) + 1}`,
    webhookName: pick(
      ['Tell the warehouse', 'Update our books', 'Chat message'],
      n,
    ),
    topic: pick(['order.placed', 'stock.low', 'claim.opened'], n),
    body: { topic: 'order.placed' },
    attempts: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      at: daysFromStart(between(-2, 0, n)),
      statusCode: n % 4 === 3 ? undefined : between(200, 503, n),
      milliseconds: between(40, 9000, n),
      answer: n % 4 === 3 ? undefined : pick(['ok', 'Service unavailable'], n),
    })),
    nextAttemptAt: n % 4 === 3 ? undefined : daysFromStart(1),
    createdAt: daysFromStart(between(-9, 0, n)),
  };
}
