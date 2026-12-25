import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';

/** What costs less than it did. */
@Service()
export class DealsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'discovery/deals';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly hears = ['campaign.started'];
  readonly promotions = moreOf(PromotionLoader);
  readonly promotion = oneOf(PromotionLoader);
}
