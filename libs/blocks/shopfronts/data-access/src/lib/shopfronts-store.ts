import { ResourceRef, Service, inject } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { CollectionLoader } from '@marketplace/entities/collection/data-access';

/** Finds what the shopfronts of a page show. */
@Service()
export class ShopfrontsStore extends DomainStore {
  protected readonly domain = 'blocks/shopfronts';
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
  private readonly listingLoader = inject(ListingLoader);
  readonly collections = moreOf(CollectionLoader);
  readonly collection = oneOf(CollectionLoader);

  /** These ones, in this order. */
  chosenListings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingLoader.many(ids);
  }
}
