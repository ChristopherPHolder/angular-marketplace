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
import { BidLoader } from '@marketplace/entities/bid/data-access';

/** Auctions in which suppliers bid the price down. */
@Service()
export class ReverseAuctionsStore extends KindStore<
  AuctionSale,
  AuctionSaleDraft
> {
  protected readonly domain = 'sourcing/reverse-auctions';
  protected readonly loader = inject(AuctionSaleLoader);
  protected readonly repository = inject(AuctionSaleRepository);
  protected override readonly moves = ['open', 'cancelled'] as const;
  readonly bids = moreOf(BidLoader);
  readonly bid = oneOf(BidLoader);
}
