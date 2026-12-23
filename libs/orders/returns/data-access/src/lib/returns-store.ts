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
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { Claim, ClaimDraft } from '@marketplace/entities/claim/model';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';

/** Sending something back. */
@Service()
export class ReturnsStore {
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(ClaimRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Claims, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    const found = this.claimsLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async open(draft: ClaimDraft): Promise<Claim> {
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'return.requested',
      text: 'The seller knows that you want to send back something from order {what}',
      values: { what: created.orderName },
    });
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<ClaimDraft>): Promise<Claim> {
    const claim = await this.repository.change(id, changes);
    this.refresh();
    return claim;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  orders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Order> | undefined> {
    return this.ordersLoader.list(() => {
      const asked = request();
      return asked && { side: 'buying', ...asked };
    });
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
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
