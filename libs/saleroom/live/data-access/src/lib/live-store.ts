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
import { BidLoader } from '@marketplace/entities/bid/data-access';
import { Bid } from '@marketplace/entities/bid/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';

/** The sale while it runs. */
@Service()
export class LiveStore {
  private readonly lotsLoader = inject(LotLoader);
  private readonly bidsLoader = inject(BidLoader);
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly repository = inject(LotRepository);
  private readonly lotsStore = inject(LotsStore);
  private readonly biddersStore = inject(BiddersStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.lotsStore.refresh();
    this.biddersStore.refresh();
  }

  bids(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Bid> | undefined> {
    return this.bidsLoader.list(request);
  }

  bid(id: () => string | undefined): ResourceRef<Bid | undefined> {
    return this.bidsLoader.one(id);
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
