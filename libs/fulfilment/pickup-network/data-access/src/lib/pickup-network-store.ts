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
import { AddressLoader } from '@marketplace/entities/address/data-access';
import { Address } from '@marketplace/entities/address/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import {
  Store,
  StoreDraft,
  StoreStatus,
  nextStoreStatuses,
} from '@marketplace/entities/store/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<StoreStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'on-a-break', label: 'Take a break' },
  { value: 'closed', label: 'Close', isFinal: true },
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

/** Places where buyers collect parcels. */
@Service()
export class PickupNetworkStore {
  private readonly storesLoader = inject(StoreLoader);
  private readonly addressesLoader = inject(AddressLoader);
  private readonly repository = inject(StoreRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Stores, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Store> | undefined> {
    const found = this.storesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Store | undefined> {
    return this.storesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(shop: Store): readonly NextStep<StoreStatus>[] {
    const next = nextStoreStatuses(shop);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(shop: Store, status: StoreStatus): Promise<Store> {
    const moved = await this.repository.change(shop.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: StoreDraft): Promise<Store> {
    const shop = await this.repository.create(draft);
    this.refresh();
    return shop;
  }

  async change(id: string, changes: Partial<StoreDraft>): Promise<Store> {
    const shop = await this.repository.change(id, changes);
    this.refresh();
    return shop;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  addresses(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Address> | undefined> {
    return this.addressesLoader.list(request);
  }

  address(id: () => string | undefined): ResourceRef<Address | undefined> {
    return this.addressesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `register-a-pickup-point`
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
        kind: `fulfilment/pickup-network/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
