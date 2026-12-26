import { ResourceRef, Service, inject } from '@angular/core';
import {
  DomainStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Finds what the showcases of a page show. */
@Service()
export class ShowcasesStore extends DomainStore {
  protected readonly domain = 'blocks/showcases';
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
  private readonly listingLoader = inject(ListingLoader);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);

  /** These ones, in this order. */
  chosenListings(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingLoader.many(ids);
  }
}
