import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** Taking good sellers to more markets. */
@Service()
export class ExpansionStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'seller-relations/expansion';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
