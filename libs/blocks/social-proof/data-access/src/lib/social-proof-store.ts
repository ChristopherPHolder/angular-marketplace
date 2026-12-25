import { ResourceRef, Service, inject } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { ReviewLoader } from '@marketplace/entities/review/data-access';

/** Finds what the social proof of a page show. */
@Service()
export class SocialProofStore extends DomainStore {
  protected readonly domain = 'blocks/social-proof';
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
  private readonly listingLoader = inject(ListingLoader);
  readonly reviews = moreOf(ReviewLoader);
  readonly review = oneOf(ReviewLoader);

  /** These ones, in this order. */
  chosenListings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingLoader.many(ids);
  }
}
