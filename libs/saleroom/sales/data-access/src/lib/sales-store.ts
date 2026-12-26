import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  AuctionSale,
  AuctionSaleDraft,
} from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleLoader,
  AuctionSaleRepository,
} from '@marketplace/entities/auction-sale/data-access';

/** Sales by auction. */
@Service()
export class SalesStore extends KindStore<AuctionSale, AuctionSaleDraft> {
  protected readonly domain = 'saleroom/sales';
  protected readonly loader = inject(AuctionSaleLoader);
  protected readonly repository = inject(AuctionSaleRepository);
  protected override readonly moves = [
    'open',
    'closed',
    'settled',
    'cancelled',
  ] as const;
}
