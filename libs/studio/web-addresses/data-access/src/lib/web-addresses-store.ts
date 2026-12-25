import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';

/** Where a market lives. */
@Service()
export class WebAddressesStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'studio/web-addresses';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
}
