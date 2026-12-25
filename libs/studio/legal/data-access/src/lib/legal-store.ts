import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';

/** What the law wants. */
@Service()
export class LegalStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'studio/legal';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
}
