import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { Promotion } from '@marketplace/entities/promotion/model';

/** Finds what the banners of a page show. */
@Service()
export class BannersStore {
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly listingsLoader = inject(ListingLoader);

  promotions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    return this.promotionsLoader.list(request);
  }

  promotion(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /** These ones, in this order. */
  chosenListings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.many(ids);
  }
}
