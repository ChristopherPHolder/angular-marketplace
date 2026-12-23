import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  WORLD_WEBHOOKS,
} from '@marketplace/sources/made-up/world';
import type { Webhook } from '@marketplace/entities/webhook/model';

/** Without what is worked out each time: names that follow from the rest. */
export type WebhookRecord = Omit<Webhook, 'ownerName' | 'appName'>;

/** Webhooks on the first day, the same ones every time the server starts. */
export function makeWebhooks(
  demo: DemoStart,
  chance: Chance,
): readonly WebhookRecord[] {
  return WORLD_WEBHOOKS.map((webhook, index) => ({
    ...webhook,
    status:
      index === 5
        ? ('failing' as const)
        : index === 2
          ? ('paused' as const)
          : ('active' as const),
    secretHint: `whs_…${chance.between(4096, 65535).toString(16)}`,
    failuresInARow: index === 5 ? 14 : 0,
    successRate: index === 5 ? 61 : chance.between(96, 100),
    lastDeliveryAt: demo.at(-chance.next() * 2),
    createdAt: demo.at(-chance.between(40, 300)),
  }));
}
