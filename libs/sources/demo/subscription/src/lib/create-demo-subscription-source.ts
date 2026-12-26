import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Subscription,
  SUBSCRIPTION_KIND,
  SubscriptionDraft,
  subscriptionProblem,
} from '@marketplace/entities/subscription/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { SubscriptionRecord, makeSubscriptions } from './make-subscriptions';

/** Subscriptions that live in memory. What people change stays until the server stops. */
export function createDemoSubscriptionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Subscription, SubscriptionDraft> {
  const demo = connection.market(market);

  const settle = (item: SubscriptionRecord): Subscription => ({
    ...item,
    planName: demo.nameOf('plan', item.planId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.tableOf(SUBSCRIPTION_KIND, makeSubscriptions, settle);

  return demoSource<Subscription, SubscriptionDraft, SubscriptionRecord>({
    kind: SUBSCRIPTION_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'trial',
      startedAt: now,
      payments: 0,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => subscriptionProblem(after),
  });
}
