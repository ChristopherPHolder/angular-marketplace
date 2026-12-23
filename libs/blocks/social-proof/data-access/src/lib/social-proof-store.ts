import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ReviewLoader } from '@marketplace/entities/review/data-access';
import { Review } from '@marketplace/entities/review/model';

/** Finds what the social proof of a page show. */
@Service()
export class SocialProofStore {
  private readonly listingsLoader = inject(ListingLoader);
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

  reviews(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Review> | undefined> {
    return this.reviewsLoader.list(request);
  }

  review(id: () => string | undefined): ResourceRef<Review | undefined> {
    return this.reviewsLoader.one(id);
  }
}
