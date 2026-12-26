import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Market, MarketDraft } from '@marketplace/entities/market/model';
import {
  MarketLoader,
  MarketRepository,
} from '@marketplace/entities/market/data-access';
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';

/** Trying two versions. */
@Service()
export class ExperimentsStore extends KindStore<Market, MarketDraft> {
  protected readonly domain = 'studio/experiments';
  protected readonly loader = inject(MarketLoader);
  protected readonly repository = inject(MarketRepository);
  protected override readonly leavesTracesIn = [inject(AudienceRulesStore)];
}
