import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import {
  AddressLoader,
  AddressRepository,
} from '@marketplace/entities/address/data-access';
import { Address, AddressDraft } from '@marketplace/entities/address/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Where it is. */
@Service()
export class LocationStore {
  private readonly addressesLoader = inject(AddressLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(AddressRepository);
  private readonly version = signal(0);

  /** Addresses, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Address> | undefined> {
    return this.addressesLoader.list(() => {
      this.version();
      const asked = request();
      return asked && { ...asked };
    });
  }

  one(id: () => string | undefined): ResourceRef<Address | undefined> {
    return this.addressesLoader.one(id);
  }

  /** How many there are, such as `count({ id: …  })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: AddressDraft): Promise<Address> {
    const address = await this.repository.create(draft);
    this.refresh();
    return address;
  }

  async change(id: string, changes: Partial<AddressDraft>): Promise<Address> {
    const address = await this.repository.change(id, changes);
    this.refresh();
    return address;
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

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
