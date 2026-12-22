import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AddressLoader } from '@marketplace/entities/address/data-access';
import { Address } from '@marketplace/entities/address/model';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import { FiltersStore } from '@marketplace/search/filters/data-access';

/** Searching by place. */
@Service()
export class MapSearchStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly addressesLoader = inject(AddressLoader);
  private readonly repository = inject(ListingRepository);
  private readonly filters = inject(FiltersStore);
  private readonly version = signal(0);

  /** Listings, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(() => {
      this.version();
      const asked = request();
      return asked && { ...asked };
    });
  }

  one(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async publish(draft: ListingDraft): Promise<Listing> {
    const listing = await this.repository.create(draft);
    this.refresh();
    return listing;
  }

  async change(id: string, changes: Partial<ListingDraft>): Promise<Listing> {
    const listing = await this.repository.change(id, changes);
    this.refresh();
    return listing;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.filters.refresh();
  }

  addresses(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Address> | undefined> {
    return this.addressesLoader.list(request);
  }

  address(id: () => string | undefined): ResourceRef<Address | undefined> {
    return this.addressesLoader.one(id);
  }
}
