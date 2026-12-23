import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
} from '@marketplace/entities/auction-sale/model';
import { LotLoader } from '@marketplace/entities/lot/data-access';
import { Lot } from '@marketplace/entities/lot/model';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';

/** The catalog of each sale, for everyone. */
@Service()
export class CatalogsStore {
  private readonly auctionSalesLoader = inject(AuctionSaleLoader);
  private readonly lotsLoader = inject(LotLoader);
  private readonly repository = inject(AuctionSaleRepository);
  private readonly sales = inject(SalesStore);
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.sales.refresh();
  }

  lots(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Lot> | undefined> {
    return this.lotsLoader.list(request);
  }

  lot(id: () => string | undefined): ResourceRef<Lot | undefined> {
    return this.lotsLoader.one(id);
  }
}
