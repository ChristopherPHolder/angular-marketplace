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
  CarrierLoader,
  CarrierRepository,
} from '@marketplace/entities/carrier/data-access';
import {
  Carrier,
  CarrierDraft,
  CarrierStatus,
  nextCarrierStatuses,
} from '@marketplace/entities/carrier/model';
import { ContractLoader } from '@marketplace/entities/contract/data-access';
import { Contract } from '@marketplace/entities/contract/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CarrierStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'paused', label: 'Pause' },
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

/** The firms that carry our parcels. */
@Service()
export class CarriersStore {
  private readonly carriersLoader = inject(CarrierLoader);
  private readonly contractsLoader = inject(ContractLoader);
  private readonly repository = inject(CarrierRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Carriers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    const found = this.carriersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'setup' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(carrier: Carrier): readonly NextStep<CarrierStatus>[] {
    const next = nextCarrierStatuses(carrier);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(carrier: Carrier, status: CarrierStatus): Promise<Carrier> {
    const moved = await this.repository.change(carrier.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: CarrierDraft): Promise<Carrier> {
    const carrier = await this.repository.create(draft);
    this.refresh();
    return carrier;
  }

  async change(id: string, changes: Partial<CarrierDraft>): Promise<Carrier> {
    const carrier = await this.repository.change(id, changes);
    this.refresh();
    return carrier;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  contracts(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Contract> | undefined> {
    return this.contractsLoader.list(request);
  }

  contract(id: () => string | undefined): ResourceRef<Contract | undefined> {
    return this.contractsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-a-carrier`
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
        kind: `shipping-desk/carriers/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
