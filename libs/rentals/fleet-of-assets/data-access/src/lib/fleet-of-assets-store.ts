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
import { NextStep } from '@marketplace/core/processes/util';
import {
  AssetLoader,
  AssetRepository,
} from '@marketplace/entities/asset/data-access';
import {
  Asset,
  AssetDraft,
  AssetStatus,
  nextAssetStatuses,
} from '@marketplace/entities/asset/model';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AssetStatus>[] = [
  { value: 'available', label: 'Make available' },
  { value: 'workshop', label: 'Send to the workshop' },
  { value: 'retired', label: 'Retire' },
];

/** The things that can be rented, and how busy they are. */
@Service()
export class FleetOfAssetsStore {
  private readonly assetsLoader = inject(AssetLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(AssetRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Things to lend, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Asset> | undefined> {
    const found = this.assetsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Asset | undefined> {
    return this.assetsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'available' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(asset: Asset): readonly NextStep<AssetStatus>[] {
    const next = nextAssetStatuses(asset);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(asset: Asset, status: AssetStatus): Promise<Asset> {
    const moved = await this.repository.change(asset.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AssetDraft): Promise<Asset> {
    const asset = await this.repository.create(draft);
    this.refresh();
    return asset;
  }

  async change(id: string, changes: Partial<AssetDraft>): Promise<Asset> {
    const asset = await this.repository.change(id, changes);
    this.refresh();
    return asset;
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
    return `markets/${market}/settings/rentals/fleet-of-assets/${page}`;
  }
}
