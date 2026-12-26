import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { AuctionSaleRepository } from './auction-sale-repository';

/** Loads auctions for a page, and follows what is asked for. */
@Service()
export class AuctionSaleLoader extends KindLoader<AuctionSale> {
  protected readonly repository = inject(AuctionSaleRepository);
}
