import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Lot, LotDraft } from '@marketplace/entities/lot/model';
import {
  LotLoader,
  LotRepository,
} from '@marketplace/entities/lot/data-access';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { BidLoader } from '@marketplace/entities/bid/data-access';
import { AuctionSaleLoader } from '@marketplace/entities/auction-sale/data-access';

/** The sale while it runs. */
@Service()
export class LiveStore extends KindStore<Lot, LotDraft> {
  protected readonly domain = 'saleroom/live';
  protected readonly loader = inject(LotLoader);
  protected readonly repository = inject(LotRepository);
  protected override readonly leavesTracesIn = [
    inject(LotsStore),
    inject(BiddersStore),
  ];
  readonly bids = moreOf(BidLoader);
  readonly bid = oneOf(BidLoader);
  readonly auctionSales = moreOf(AuctionSaleLoader);
  readonly auctionSale = oneOf(AuctionSaleLoader);
}
