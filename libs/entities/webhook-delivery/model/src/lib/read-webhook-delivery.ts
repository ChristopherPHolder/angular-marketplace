import type { DeliveryAttempt, WebhookDelivery } from './webhook-delivery';
import { WEBHOOK_DELIVERY_STATUSES } from './webhook-delivery-options';
import { listOf, moment, number, object, oneOf, record, text } from './readers';

const readDeliveryAttempt = object<DeliveryAttempt>(
  {
    at: moment,
    milliseconds: number,
  },
  {
    statusCode: number,
    answer: text,
  },
);

const read = object<WebhookDelivery>(
  {
    id: text,
    status: oneOf(WEBHOOK_DELIVERY_STATUSES),
    webhookId: text,
    webhookName: text,
    topic: text,
    body: record,
    attempts: listOf(readDeliveryAttempt),
    createdAt: moment,
  },
  {
    nextAttemptAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readWebhookDelivery(
  value: unknown,
): WebhookDelivery | undefined {
  return read(value);
}
