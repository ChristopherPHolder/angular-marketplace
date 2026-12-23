import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { AuctionSaleLoader } from '@marketplace/entities/auction-sale/data-access';
import { AuctionSale } from '@marketplace/entities/auction-sale/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';

/** The saleroom today. */
@Service()
export class TodayStore {
  private readonly lotsLoader = inject(LotLoader);
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly repository = inject(LotRepository);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  auctionSales(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AuctionSale> | undefined> {
    return this.auctionSalesLoader.list(request);
  }

  auctionSale(
    id: () => string | undefined,
  ): ResourceRef<AuctionSale | undefined> {
    return this.auctionSalesLoader.one(id);
  }
}
