import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
  AUCTION_SALE_KIND,
} from '@marketplace/entities/auction-sale/model';

/** The auctions of the current market, from our own backend. */
@Service()
export class AuctionSaleRepository extends KindRepository<
  AuctionSale,
  AuctionSaleDraft
> {
  readonly kind = AUCTION_SALE_KIND;
}
