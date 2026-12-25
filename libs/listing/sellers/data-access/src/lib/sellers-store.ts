import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';

/** Who is behind a listing. */
@Service()
export class SellersStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'listing/sellers';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  private readonly listingsLoader = inject(ListingLoader);

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  /** These ones, in this order. */
  listingsWith(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.many(ids);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
