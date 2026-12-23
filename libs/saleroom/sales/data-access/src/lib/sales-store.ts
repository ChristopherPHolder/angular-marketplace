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
import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
  AuctionSaleStatus,
  nextAuctionSaleStatuses,
} from '@marketplace/entities/auction-sale/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<AuctionSaleStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
  { value: 'settled', label: 'Settle' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Sales by auction. */
@Service()
export class SalesStore {
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly repository = inject(AuctionSaleRepository);
  private readonly version = signal(0);

  /** Auctions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AuctionSale> | undefined> {
    const found = this.auctionSalesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<AuctionSale | undefined> {
    return this.auctionSalesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(auctionSale: AuctionSale): readonly NextStep<AuctionSaleStatus>[] {
    const next = nextAuctionSaleStatuses(auctionSale);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    auctionSale: AuctionSale,
    status: AuctionSaleStatus,
  ): Promise<AuctionSale> {
    const moved = await this.repository.change(auctionSale.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: AuctionSaleDraft): Promise<AuctionSale> {
    const auctionSale = await this.repository.create(draft);
    this.refresh();
    return auctionSale;
  }

  async change(
    id: string,
    changes: Partial<AuctionSaleDraft>,
  ): Promise<AuctionSale> {
    const auctionSale = await this.repository.change(id, changes);
    this.refresh();
    return auctionSale;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
