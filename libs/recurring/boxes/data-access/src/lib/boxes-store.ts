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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Curated boxes sent regularly. */
@Service()
export class BoxesStore extends KindStore<Subscription, SubscriptionDraft> {
  protected readonly domain = 'recurring/boxes';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
