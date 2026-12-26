import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Subscription,
  SubscriptionDraft,
  SUBSCRIPTION_KIND,
} from '@marketplace/entities/subscription/model';

/** The subscriptions of the current market, from our own backend. */
@Service()
export class SubscriptionRepository extends KindRepository<
  Subscription,
  SubscriptionDraft
> {
  readonly kind = SUBSCRIPTION_KIND;
}
