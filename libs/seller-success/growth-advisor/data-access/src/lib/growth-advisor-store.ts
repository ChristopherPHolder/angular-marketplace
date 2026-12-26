import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { GoalLoader } from '@marketplace/entities/goal/data-access';

/** Ideas to sell more. */
@Service()
export class GrowthAdvisorStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'seller-success/growth-advisor';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly moves = ['live', 'paused'] as const;
  readonly goals = moreOf(GoalLoader);
  readonly goal = oneOf(GoalLoader);
}
