import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_WEBHOOKS,
} from '@marketplace/sources/made-up/world';
import type { WebhookDelivery } from '@marketplace/entities/webhook-delivery/model';

/** Without what is worked out each time: names that follow from the rest. */
export type WebhookDeliveryRecord = Omit<WebhookDelivery, 'webhookName'>;

/** How many minutes after the first attempt each of them is. */
const WAITS = [0, 1, 6, 36, 156, 876];

/** Messages on the first day, the same ones every time the server starts. */
export function makeWebhookDeliveries(
  demo: DemoStart,
  chance: Chance,
): readonly WebhookDeliveryRecord[] {
  return count(90, (number) => {
    const webhook = chance.pick(WORLD_WEBHOOKS);
    const topic = chance.pick(webhook.topics);
    const minutesAgo = Math.round((number - 0.5) ** 1.9 * 1.7);
    const isDown = webhook.name === 'The old till';
    const status = isDown
      ? minutesAgo > 1_000
        ? ('failed' as const)
        : ('retrying' as const)
      : ('delivered' as const);
    const createdAt = -minutesAgo / 1_440;
    // As long as it isn't given up, only what had time to happen has happened.
    const tries = isDown
      ? WAITS.filter((wait) => wait <= minutesAgo)
      : chance.happens(0.1) && minutesAgo > 1
        ? WAITS.slice(0, 2)
        : WAITS.slice(0, 1);
    const order = chance.pick(demo.world.orders);
    return {
      id: `demo:${number}`,
      status,
      webhookId: webhook.id,
      topic,
      body: {
        topic,
        id: order.id,
        number: order.number,
        total: order.total.amount,
        currency: order.total.currency,
      },
      attempts: tries.map((wait, index) => {
        const isLast = index === tries.length - 1;
        const arrived = !isDown && isLast;
        return {
          at: demo.at(createdAt + wait / 1_440),
          statusCode: arrived ? 200 : 503,
          milliseconds: arrived
            ? chance.between(60, 700)
            : chance.between(900, 9_000),
          answer: arrived ? 'ok' : 'Service unavailable',
        };
      }),
      nextAttemptAt:
        status === 'retrying'
          ? demo.at(createdAt + (WAITS[tries.length] ?? 1_440) / 1_440)
          : undefined,
      createdAt: demo.at(createdAt),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
