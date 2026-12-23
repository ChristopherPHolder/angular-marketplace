import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { WebhookSource } from '@marketplace/entities/webhook/contract';
import {
  Webhook,
  WebhookDraft,
  canWebhookBecome,
  webhookTitle,
  selectWebhooks,
  webhookProblem,
} from '@marketplace/entities/webhook/model';

import { WebhookRecord, makeWebhooks } from './make-webhooks';

/** Webhooks that live in memory. What people change stays until the server stops. */
export function createDemoWebhookSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): WebhookSource {
  const demo = connection.market(market);

  const settle = (item: WebhookRecord): Webhook => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    appName: item.appId ? demo.nameOf('app', item.appId) : undefined,
  });
  const table = demo.table<Webhook>('webhook', webhookTitle, (start, chance) =>
    makeWebhooks(start, chance).map(settle),
  );

  return demoSource<Webhook, WebhookDraft, WebhookRecord>({
    label: 'webhook',
    table,
    select: selectWebhooks,
    begin: (draft, id) => ({
      status: 'active',
      secretHint: 'whs_…',
      failuresInARow: 0,
      successRate: 100,
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canWebhookBecome,
    problem: (after) => webhookProblem(after),
  });
}
