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
  CategoryLoader,
  CategoryRepository,
} from '@marketplace/entities/category/data-access';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { CatalogStore } from '@marketplace/studio/catalog/data-access';

/** What comes first. */
@Service()
export class SearchTuningStore {
  private readonly categoriesLoader = inject(CategoryLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(CategoryRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly catalog = inject(CatalogStore);
  private readonly version = signal(0);

  /** Categories, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    const found = this.categoriesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'visible' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: CategoryDraft): Promise<Category> {
    const category = await this.repository.create(draft);
    this.refresh();
    return category;
  }

  async change(id: string, changes: Partial<CategoryDraft>): Promise<Category> {
    const category = await this.repository.change(id, changes);
    this.refresh();
    return category;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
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
    return `markets/${market}/settings/studio/search-tuning/${page}`;
  }
}
