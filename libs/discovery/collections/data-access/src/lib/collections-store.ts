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
  CollectionLoader,
  CollectionRepository,
} from '@marketplace/entities/collection/data-access';
import {
  Collection,
  CollectionDraft,
} from '@marketplace/entities/collection/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Listings somebody put together with care. */
@Service()
export class CollectionsStore {
  private readonly collectionsLoader = inject(CollectionLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(CollectionRepository);
  private readonly version = signal(0);

  /** Collections, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    return this.collectionsLoader.list(() => {
      this.version();
      const asked = request();
      return asked && { ...asked };
    });
  }

  one(id: () => string | undefined): ResourceRef<Collection | undefined> {
    return this.collectionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: CollectionDraft): Promise<Collection> {
    const collection = await this.repository.create(draft);
    this.refresh();
    return collection;
  }

  async change(
    id: string,
    changes: Partial<CollectionDraft>,
  ): Promise<Collection> {
    const collection = await this.repository.change(id, changes);
    this.refresh();
    return collection;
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
