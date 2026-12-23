import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { GuideLoader } from '@marketplace/entities/guide/data-access';
import { Guide } from '@marketplace/entities/guide/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ReviewLoader } from '@marketplace/entities/review/data-access';
import { Review } from '@marketplace/entities/review/model';

/** Finds what the feeds of a page show. */
@Service()
export class FeedsStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly guidesLoader = inject(GuideLoader);
  private readonly reviewsLoader = inject(ReviewLoader);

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

  guides(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Guide> | undefined> {
    return this.guidesLoader.list(request);
  }

  guide(id: () => string | undefined): ResourceRef<Guide | undefined> {
    return this.guidesLoader.one(id);
  }

  reviews(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Review> | undefined> {
    return this.reviewsLoader.list(request);
  }

  review(id: () => string | undefined): ResourceRef<Review | undefined> {
    return this.reviewsLoader.one(id);
  }
}
