import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';
import { SellingServer } from '@marketplace/selling/sales/data-access';
import {
  LabelsAnswer,
  ParcelLabel,
  ShippingProfile,
} from '@marketplace/selling/shipping/util';

const TO_PACK = { status: 'preparing', direction: 'outbound' } as const;

/** What a seller packs and sends, and on which terms. */
@Service()
export class ShippingStore {
  private readonly loader = inject(ShipmentLoader);
  private readonly repository = inject(ShipmentRepository);
  private readonly orders = inject(OrderRepository);
  private readonly server = inject(SellingServer);
  private readonly notifications = inject(Notifications);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Parcels that wait for somebody to pack them. */
  waiting(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    const found = this.loader.list(() => ({
      side: 'selling',
      ...request(),
      filters: TO_PACK,
    }));
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('order.placed')();
      this.notifications.about('order.cancelled')();
    });
  }

  waitingCount(): Signal<number | undefined> {
    const page = this.waiting(() => ({ pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** With the address of each buyer. Of these orders only, or of all that wait. */
  labels(orderIds: () => string): ResourceRef<LabelsAnswer | undefined> {
    const found = resource({
      params: orderIds,
      loader: ({ params: orders }) =>
        this.server.get<LabelsAnswer>('labels', orders ? { orders } : {}),
    });
    return reloadOn(found, () => this.version());
  }

  /** Whoever packs an order gets a label for it. */
  async pack(orders: LabelsAnswer['notPacked']): Promise<void> {
    try {
      for (const { id } of orders)
        await this.orders.change(id, { status: 'preparing' });
    } finally {
      this.refresh();
    }
  }

  async weigh(
    { shipmentId }: ParcelLabel,
    changes: { readonly weight?: number; readonly parcels?: number },
  ): Promise<void> {
    await this.repository.change(shipmentId, changes);
  }

  /** They left. Their orders move on by themselves, and buyers hear about it. */
  async handOver(labels: readonly ParcelLabel[]): Promise<void> {
    const sentAt = new Date().toISOString();
    try {
      for (const { shipmentId } of labels)
        await this.repository.change(shipmentId, { status: 'sent', sentAt });
    } finally {
      this.refresh();
    }
  }

  profiles(): ResourceRef<readonly ShippingProfile[] | undefined> {
    return resource({
      id: `shipping-profiles:${this.market.configuration().market}`,
      loader: () =>
        this.server.get<readonly ShippingProfile[]>('shipping-profiles'),
    });
  }

  saveProfiles(
    profiles: readonly ShippingProfile[],
  ): Promise<readonly ShippingProfile[]> {
    return this.server.put('shipping-profiles', profiles);
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
