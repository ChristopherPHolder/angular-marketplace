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
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Keeping those who want to leave. */
@Service()
export class RetentionStore extends KindStore<Subscription, SubscriptionDraft> {
  protected readonly domain = 'recurring/retention';
  protected readonly loader = inject(SubscriptionLoader);
  protected readonly repository = inject(SubscriptionRepository);
  protected override readonly moves = [
    'active',
    'cancelled',
    'paused',
  ] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
