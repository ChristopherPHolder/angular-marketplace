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
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
} from '@marketplace/entities/delivery-area/model';
import { DeliveryAreasStore } from '@marketplace/fleet/delivery-areas/data-access';

/** When buyers can ask for delivery. */
@Service()
export class TimeWindowsStore {
  private readonly deliveryAreasLoader = inject(DeliveryAreaLoader);
  private readonly repository = inject(DeliveryAreaRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly deliveryAreasStore = inject(DeliveryAreasStore);
  private readonly version = signal(0);

  /** Delivery areas, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<DeliveryArea> | undefined> {
    const found = this.deliveryAreasLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<DeliveryArea | undefined> {
    return this.deliveryAreasLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: DeliveryAreaDraft): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.create(draft);
    this.refresh();
    return deliveryArea;
  }

  async change(
    id: string,
    changes: Partial<DeliveryAreaDraft>,
  ): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.change(id, changes);
    this.refresh();
    return deliveryArea;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.deliveryAreasStore.refresh();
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
    return `markets/${market}/settings/fleet/time-windows/${page}`;
  }
}
