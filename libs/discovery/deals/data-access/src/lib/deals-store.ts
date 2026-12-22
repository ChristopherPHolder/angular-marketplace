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
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import { PromotionLoader } from '@marketplace/entities/promotion/data-access';
import { Promotion } from '@marketplace/entities/promotion/model';

/** What costs less than it did. */
@Service()
export class DealsStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly promotionsLoader = inject(PromotionLoader);
  private readonly repository = inject(ListingRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Listings, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    const found = this.listingsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('campaign.started')();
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  promotions(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    return this.promotionsLoader.list(request);
  }

  promotion(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.promotionsLoader.one(id);
  }
}
