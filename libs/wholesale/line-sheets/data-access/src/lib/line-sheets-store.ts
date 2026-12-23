import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import {
  Catalog,
  CatalogDraft,
  CatalogStatus,
  nextCatalogStatuses,
} from '@marketplace/entities/catalog/model';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CatalogStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'archived', label: 'Archive' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Price lists with pictures that dealers order from. */
@Service()
export class LineSheetsStore {
  private readonly catalogsLoader = inject(CatalogLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(CatalogRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Catalogs, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Catalog> | undefined> {
    const found = this.catalogsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Catalog | undefined> {
    return this.catalogsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(catalog: Catalog): readonly NextStep<CatalogStatus>[] {
    const next = nextCatalogStatuses(catalog);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(catalog: Catalog, status: CatalogStatus): Promise<Catalog> {
    const moved = await this.repository.change(catalog.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CatalogDraft): Promise<Catalog> {
    const catalog = await this.repository.create(draft);
    this.refresh();
    return catalog;
  }

  async change(id: string, changes: Partial<CatalogDraft>): Promise<Catalog> {
    const catalog = await this.repository.change(id, changes);
    this.refresh();
    return catalog;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `compose-a-line-sheet`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `wholesale/line-sheets/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
