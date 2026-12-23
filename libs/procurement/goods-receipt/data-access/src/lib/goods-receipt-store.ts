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
import { PurchaseOrderLoader } from '@marketplace/entities/purchase-order/data-access';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Recording what actually arrived. */
@Service()
export class GoodsReceiptStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly purchaseOrdersLoader = inject(PurchaseOrderLoader);
  private readonly repository = inject(ShipmentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Deliveries, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Shipment> | undefined> {
    const found = this.shipmentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Shipment | undefined> {
    return this.shipmentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'preparing' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async announce(draft: ShipmentDraft): Promise<Shipment> {
    const shipment = await this.repository.create(draft);
    this.refresh();
    return shipment;
  }

  async change(id: string, changes: Partial<ShipmentDraft>): Promise<Shipment> {
    const shipment = await this.repository.change(id, changes);
    this.refresh();
    return shipment;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  purchaseOrders(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<PurchaseOrder> | undefined> {
    return this.purchaseOrdersLoader.list(request);
  }

  purchaseOrder(
    id: () => string | undefined,
  ): ResourceRef<PurchaseOrder | undefined> {
    return this.purchaseOrdersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `record-a-receipt`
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
        kind: `procurement/goods-receipt/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
