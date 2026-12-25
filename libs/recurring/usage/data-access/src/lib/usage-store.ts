import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Subscription,
  SubscriptionDraft,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Measuring what is used and charging for it. */
@Service()
export class UsageStore extends KindStore<Subscription, SubscriptionDraft> {
  protected readonly domain = 'recurring/usage';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
