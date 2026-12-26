import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  WEBHOOK_DELIVERY_KIND,
  WebhookDelivery,
  WebhookDeliveryDraft,
} from '@marketplace/entities/webhook-delivery/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  WebhookDeliveryRecord,
  makeWebhookDeliveries,
} from './make-webhook-deliveries';

/** Messages that live in memory. What people change stays until the server stops. */
export function createDemoWebhookDeliverySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<WebhookDelivery, WebhookDeliveryDraft> {
  const demo = connection.market(market);

  const settle = (item: WebhookDeliveryRecord): WebhookDelivery => ({
    ...item,
    webhookName: demo.nameOf('webhook', item.webhookId),
  });
  const table = demo.tableOf(
    WEBHOOK_DELIVERY_KIND,
    makeWebhookDeliveries,
    settle,
  );

  return demoSource<
    WebhookDelivery,
    WebhookDeliveryDraft,
    WebhookDeliveryRecord
  >({
    kind: WEBHOOK_DELIVERY_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'waiting',
      attempts: [],
      createdAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
