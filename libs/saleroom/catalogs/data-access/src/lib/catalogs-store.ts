import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';
import { LotLoader } from '@marketplace/entities/lot/data-access';

/** The catalog of each sale, for everyone. */
@Service()
export class CatalogsStore extends KindStore<AuctionSale, AuctionSaleDraft> {
  protected readonly domain = 'saleroom/catalogs';
  protected readonly loader = inject(AuctionSaleLoader);
  protected readonly repository = inject(AuctionSaleRepository);
  protected override readonly leavesTracesIn = [inject(SalesStore)];
  readonly lots = moreOf(LotLoader);
  readonly lot = oneOf(LotLoader);
}
