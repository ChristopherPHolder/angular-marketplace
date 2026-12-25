import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';

/** Whether everything runs. */
@Service()
export class SystemStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'operations/system';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
}
