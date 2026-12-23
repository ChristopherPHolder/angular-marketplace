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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** What selling costs. */
@Service()
export class PlansStore {
  private readonly sellersLoader = inject(SellerLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(SellerRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly inventory = inject(InventoryStore);
  private readonly version = signal(0);

  /** Sellers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
    const found = this.sellersLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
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
    return `markets/${market}/settings/selling/plans/${page}`;
  }
}
