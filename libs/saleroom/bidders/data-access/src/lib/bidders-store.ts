import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Bidder, BidderDraft } from '@marketplace/entities/bidder/model';
import {
  BidderLoader,
  BidderRepository,
} from '@marketplace/entities/bidder/data-access';
import { AuctionSaleLoader } from '@marketplace/entities/auction-sale/data-access';

/** Who may bid. */
@Service()
export class BiddersStore extends KindStore<Bidder, BidderDraft> {
  protected readonly domain = 'saleroom/bidders';
  protected readonly loader = inject(BidderLoader);
  protected readonly repository = inject(BidderRepository);
  protected override readonly moves = [
    'approved',
    'refused',
    'blocked',
  ] as const;
  readonly auctionSales = moreOf(AuctionSaleLoader);
  readonly auctionSale = oneOf(AuctionSaleLoader);
}
