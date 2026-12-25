import { ResourceRef, Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ListRequest, Page } from '@marketplace/core/api/util';
import {
  ListingLoader,
  ListingRepository,
  SeenListings,
} from '@marketplace/entities/listing/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';
import { MediaStore } from '@marketplace/listing/media/data-access';

/** One listing, with everything that helps to decide. */
@Service()
export class DetailsStore extends KindStore<Listing, ListingDraft> {
  protected readonly domain = 'listing/details';
  protected readonly loader = inject(ListingLoader);
  protected readonly repository = inject(ListingRepository);
  protected override readonly leavesTracesIn = [inject(MediaStore)];
  private readonly sellersLoader = inject(SellerLoader);
  private readonly seen = inject(SeenListings);

  /** Somebody opened its page. It stays in their browser. */
  remember(id: string): void {
    this.seen.remember(id);
  }

  sellers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    return this.sellersLoader.list(request);
  }

  seller(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }
}
