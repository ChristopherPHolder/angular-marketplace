import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { AuctionSaleLoader } from '@marketplace/entities/auction-sale/data-access';

/** The saleroom today. */
@Service()
export class TodayStore extends KindStore<Lot, LotDraft> {
  protected readonly domain = 'saleroom/today';
  protected readonly loader = inject(LotLoader);
  protected readonly repository = inject(LotRepository);
  readonly auctionSales = moreOf(AuctionSaleLoader);
  readonly auctionSale = oneOf(AuctionSaleLoader);
}
