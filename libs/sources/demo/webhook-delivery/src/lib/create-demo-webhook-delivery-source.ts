import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { WebhookDeliverySource } from '@marketplace/entities/webhook-delivery/contract';
import {
  WebhookDelivery,
  WebhookDeliveryDraft,
  canWebhookDeliveryBecome,
  webhookDeliveryTitle,
  selectWebhookDeliveries,
} from '@marketplace/entities/webhook-delivery/model';

import {
  WebhookDeliveryRecord,
  makeWebhookDeliveries,
} from './make-webhook-deliveries';

/** Messages that live in memory. What people change stays until the server stops. */
export function createDemoWebhookDeliverySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): WebhookDeliverySource {
  const demo = connection.market(market);

  const settle = (item: WebhookDeliveryRecord): WebhookDelivery => ({
    ...item,
    webhookName: demo.nameOf('webhook', item.webhookId),
  });
  const table = demo.table<WebhookDelivery>(
    'webhook-delivery',
    webhookDeliveryTitle,
    (start, chance) => makeWebhookDeliveries(start, chance).map(settle),
  );

  return demoSource<
    WebhookDelivery,
    WebhookDeliveryDraft,
    WebhookDeliveryRecord
  >({
    label: 'message',
    table,
    select: selectWebhookDeliveries,
    begin: (draft, id) => ({
      status: 'waiting',
      attempts: [],
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canWebhookDeliveryBecome,
  });
}
