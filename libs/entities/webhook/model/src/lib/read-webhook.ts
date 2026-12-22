import type { Webhook } from './webhook';
import { WEBHOOK_STATUSES } from './webhook-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const read = object<Webhook>(
  {
    id: text,
    status: oneOf(WEBHOOK_STATUSES),
    name: text,
    address: text,
    ownerId: text,
    ownerName: text,
    topics: listOf(text),
    secretHint: text,
    failuresInARow: number,
    successRate: number,
    createdAt: moment,
  },
  {
    appId: text,
    appName: text,
    lastDeliveryAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readWebhook(value: unknown): Webhook | undefined {
  return read(value);
}
