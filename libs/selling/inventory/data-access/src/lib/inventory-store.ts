import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import {
  Listing,
  ListingDraft,
  ListingStatus,
  nextListingStatuses,
} from '@marketplace/entities/listing/model';

/** What a seller has. */
@Service()
export class InventoryStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(ListingRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Listings, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    const found = this.listingsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('listing.blocked')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.many(ids);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What a seller can do with this one now. Only we let something go live the first time. */
  steps(listing: Listing): readonly ListingStatus[] {
    if (listing.status === 'review') return ['draft'];
    return nextListingStatuses(listing).filter(
      (status) => status !== 'expired' && status !== 'rejected',
    );
  }

  async move(listing: Listing, status: ListingStatus): Promise<Listing> {
    const moved = await this.repository.change(listing.id, { status });
    this.refresh();
    return moved;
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

  /**
   * Changes many at once, each in its own way. One that fails stops nobody else.
   *
   * @returns the ids that stayed as they were
   */
  async changeAll(
    changes: ReadonlyMap<string, Partial<ListingDraft>>,
  ): Promise<readonly string[]> {
    const ids = [...changes.keys()];
    const results = await Promise.allSettled(
      [...changes].map(([id, change]) => this.repository.change(id, change)),
    );
    this.refresh();
    return ids.filter((_, index) => results[index].status === 'rejected');
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
