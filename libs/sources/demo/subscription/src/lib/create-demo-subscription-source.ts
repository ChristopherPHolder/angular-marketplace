import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SubscriptionSource } from '@marketplace/entities/subscription/contract';
import {
  Subscription,
  SubscriptionDraft,
  canSubscriptionBecome,
  subscriptionTitle,
  selectSubscriptions,
  subscriptionProblem,
} from '@marketplace/entities/subscription/model';

import { SubscriptionRecord, makeSubscriptions } from './make-subscriptions';

/** Subscriptions that live in memory. What people change stays until the server stops. */
export function createDemoSubscriptionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SubscriptionSource {
  const demo = connection.market(market);

  const settle = (item: SubscriptionRecord): Subscription => ({
    ...item,
    planName: demo.nameOf('plan', item.planId),
    userName: demo.nameOf('user', item.userId),
  });
  const table = demo.table<Subscription>(
    'subscription',
    subscriptionTitle,
    (start, chance) => makeSubscriptions(start, chance).map(settle),
  );

  return demoSource<Subscription, SubscriptionDraft, SubscriptionRecord>({
    label: 'subscription',
    table,
    select: selectSubscriptions,
    begin: (draft, id) => ({
      status: 'trial',
      startedAt: demo.at(0),
      payments: 0,
      ...draft,
      id,
    }),
    settle,

    canBecome: canSubscriptionBecome,
    problem: (after) => subscriptionProblem(after),
  });
}
