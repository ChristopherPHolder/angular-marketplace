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
import {
  CatalogLoader,
  CatalogRepository,
} from '@marketplace/entities/catalog/data-access';
import { Catalog, CatalogDraft } from '@marketplace/entities/catalog/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Steering people to the right place to buy. */
@Service()
export class GuidedBuyingStore {
  private readonly catalogsLoader = inject(CatalogLoader);
  private readonly listingsLoader = inject(ListingLoader);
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

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `ask-for-something-new`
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
        kind: `procurement/guided-buying/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
