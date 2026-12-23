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
import { Claim } from '@marketplace/entities/claim/model';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';
import { Shipment } from '@marketplace/entities/shipment/model';
import { SellingServer } from '@marketplace/selling/sales/data-access';
import { ReturnAnswer } from '@marketplace/selling/returns-received/util';

/** What went wrong with a sale, and what the seller does about it. */
@Service()
export class ReturnsReceivedStore {
  private readonly claimsLoader = inject(ClaimLoader);
  private readonly ordersLoader = inject(OrderLoader);
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly repository = inject(ClaimRepository);
  private readonly server = inject(SellingServer);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** Loads again when something changed here, or when a buyer wrote. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    const found = this.claimsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('return.requested')();
      this.notifications.about('claim.opened')();
      this.notifications.about('claim.answered')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }

  order(id: () => string | undefined): ResourceRef<Order | undefined> {
    return this.ordersLoader.one(id);
  }

  /** There and back. */
  parcels(
    orderId: () => string | undefined,
  ): ResourceRef<Page<Shipment> | undefined> {
    return this.shipmentsLoader.list(() => {
      const id = orderId();
      return id ? { side: 'selling', filters: { orderId: id } } : undefined;
    });
  }

  count(filters: Readonly<Record<string, string>>): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** The buyer goes on: with a photo, an answer, or the parcel. */
  async waitForBuyer(claim: Claim): Promise<Claim> {
    const waiting = await this.repository.change(claim.id, {
      status: 'waiting-for-buyer',
    });
    this.refresh();
    return waiting;
  }

  /** Our server sends the money or packs another one in the same step. */
  async answer(claim: Claim, answer: ReturnAnswer): Promise<Claim> {
    const decided = await this.server.post<Claim>(
      `returns/${encodeURIComponent(claim.id)}/decision`,
      answer,
    );
    this.refresh();
    return decided;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
