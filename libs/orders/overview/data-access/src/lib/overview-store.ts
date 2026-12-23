import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Everything somebody bought, at a glance. */
@Service()
export class OverviewStore {
  private readonly ordersLoader = inject(OrderLoader);
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(OrderRepository);
  private readonly version = signal(0);

  /** Orders, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    const found = this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'placed' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async place(draft: OrderDraft): Promise<Order> {
    const order = await this.repository.create(draft);
    this.refresh();
    return order;
  }

  async change(id: string, changes: Partial<OrderDraft>): Promise<Order> {
    const order = await this.repository.change(id, changes);
    this.refresh();
    return order;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  shipments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
  }

  shipment(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }
}
