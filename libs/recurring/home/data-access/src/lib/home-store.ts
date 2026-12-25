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
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Everything customers pay for again and again. */
@Service()
export class HomeStore extends KindStore<Subscription, SubscriptionDraft> {
  protected readonly domain = 'recurring/home';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  protected override readonly moves = [
    'active',
    'paused',
    'cancelled',
  ] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
