import { ResourceRef, Service, inject } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Finds what the banners of a page show. */
@Service()
export class BannersStore extends DomainStore {
  protected readonly domain = 'blocks/banners';
  readonly promotions = moreOf(PromotionLoader);
  readonly promotion = oneOf(PromotionLoader);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
  private readonly listingLoader = inject(ListingLoader);

  /** These ones, in this order. */
  chosenListings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingLoader.many(ids);
  }
}
