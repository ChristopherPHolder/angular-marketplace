import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  ListingLoader,
  ListingRepository,
} from '@marketplace/entities/listing/data-access';
import { Listing, ListingDraft } from '@marketplace/entities/listing/model';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';

/** Which listings are suggested to whom. */
@Service()
export class RecommendationsStore {
  private readonly listingsLoader = inject(ListingLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(ListingRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Listings, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    const found = this.listingsLoader.list(request);
    return reloadOn(found, this.version);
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

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/marketing/recommendations/${page}`;
  }
}
