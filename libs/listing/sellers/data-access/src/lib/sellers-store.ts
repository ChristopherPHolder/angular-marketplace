import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';

/** Who is behind a listing. */
@Service()
export class SellersStore {
  private readonly sellersLoader = inject(SellerLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(SellerRepository);
  private readonly version = signal(0);

  /** Sellers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    const found = this.sellersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return this.sellersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'pending' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async apply(draft: SellerDraft): Promise<Seller> {
    const seller = await this.repository.create(draft);
    this.refresh();
    return seller;
  }

  async change(id: string, changes: Partial<SellerDraft>): Promise<Seller> {
    const seller = await this.repository.change(id, changes);
    this.refresh();
    return seller;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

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
