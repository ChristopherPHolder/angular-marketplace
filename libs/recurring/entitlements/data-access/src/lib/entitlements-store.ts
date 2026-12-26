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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** What subscribers may use. */
@Service()
export class EntitlementsStore extends KindStore<
  Subscription,
  SubscriptionDraft
> {
  protected readonly domain = 'recurring/entitlements';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  protected override readonly moves = ['active', 'cancelled'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
