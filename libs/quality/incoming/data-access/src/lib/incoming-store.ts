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
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import {
  Shipment,
  ShipmentDraft,
  ShipmentStatus,
  nextShipmentStatuses,
} from '@marketplace/entities/shipment/model';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';
import { Supplier } from '@marketplace/entities/supplier/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ShipmentStatus>[] = [
  { value: 'delivered', label: 'Mark as delivered' },
  { value: 'returned', label: 'Send it back' },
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

/** Checking goods as they arrive. */
@Service()
export class IncomingStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly suppliersLoader = inject(SupplierLoader);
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

  /** What can be done with this one now. */
  steps(shipment: Shipment): readonly NextStep<ShipmentStatus>[] {
    const next = nextShipmentStatuses(shipment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(shipment: Shipment, status: ShipmentStatus): Promise<Shipment> {
    const moved = await this.repository.change(shipment.id, { status });
    this.refresh();
    return moved;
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

  suppliers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    return this.suppliersLoader.list(request);
  }

  supplier(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `inspect-a-delivery`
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
        kind: `quality/incoming/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
