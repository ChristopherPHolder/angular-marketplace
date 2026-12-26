import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Subscription } from '@marketplace/entities/subscription/model';
import { SubscriptionRepository } from './subscription-repository';

/** Loads subscriptions for a page, and follows what is asked for. */
@Service()
export class SubscriptionLoader extends KindLoader<Subscription> {
  protected readonly repository = inject(SubscriptionRepository);
}
