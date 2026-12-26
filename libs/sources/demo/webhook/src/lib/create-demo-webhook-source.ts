import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Webhook,
  WEBHOOK_KIND,
  WebhookDraft,
  webhookProblem,
} from '@marketplace/entities/webhook/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { WebhookRecord, makeWebhooks } from './make-webhooks';

/** Webhooks that live in memory. What people change stays until the server stops. */
export function createDemoWebhookSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Webhook, WebhookDraft> {
  const demo = connection.market(market);

  const settle = (item: WebhookRecord): Webhook => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    appName: item.appId ? demo.nameOf('app', item.appId) : undefined,
  });
  const table = demo.tableOf(WEBHOOK_KIND, makeWebhooks, settle);

  return demoSource<Webhook, WebhookDraft, WebhookRecord>({
    kind: WEBHOOK_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'active',
      secretHint: 'whs_…',
      failuresInARow: 0,
      successRate: 100,
      createdAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => webhookProblem(after),
  });
}
