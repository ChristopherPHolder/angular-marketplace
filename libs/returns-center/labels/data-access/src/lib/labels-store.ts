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
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ShipmentStatus>[] = [
  { value: 'sent', label: 'Mark as sent' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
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

/** Labels that bring parcels home. */
@Service()
export class LabelsStore {
  private readonly shipmentsLoader = inject(ShipmentLoader);
  private readonly carriersLoader = inject(CarrierLoader);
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

  carriers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    return this.carriersLoader.list(request);
  }

  carrier(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `issue-a-return-label`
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
        kind: `returns-center/labels/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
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
    return `markets/${market}/settings/returns-center/labels/${page}`;
  }
}
