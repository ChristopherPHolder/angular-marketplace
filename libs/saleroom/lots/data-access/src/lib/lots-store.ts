import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import {
  Lot,
  LotDraft,
  LotStatus,
  nextLotStatuses,
} from '@marketplace/entities/lot/model';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<LotStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'withdrawn', label: 'Withdraw', isFinal: true },
];

/** What goes under the hammer. */
@Service()
export class LotsStore {
  private readonly lotsLoader = inject(LotLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(LotRepository);
  private readonly sales = inject(SalesStore);
  private readonly consignmentsStore = inject(ConsignmentsStore);
  private readonly version = signal(0);

  /** Lots, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Lot> | undefined> {
    const found = this.lotsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Lot | undefined> {
    return this.lotsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(lot: Lot): readonly NextStep<LotStatus>[] {
    const next = nextLotStatuses(lot);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(lot: Lot, status: LotStatus): Promise<Lot> {
    const moved = await this.repository.change(lot.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: LotDraft): Promise<Lot> {
    const lot = await this.repository.create(draft);
    this.refresh();
    return lot;
  }

  async change(id: string, changes: Partial<LotDraft>): Promise<Lot> {
    const lot = await this.repository.change(id, changes);
    this.refresh();
    return lot;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.sales.refresh();
    this.consignmentsStore.refresh();
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
