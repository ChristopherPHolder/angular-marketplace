import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** Laws on selling that differ from place to place. */
@Service()
export class LocalRulesStore extends KindStore<Policy, PolicyDraft> {
  protected readonly domain = 'cross-border/local-rules';
  protected readonly loader = inject(PolicyLoader);
  protected readonly repository = inject(PolicyRepository);
  protected override readonly moves = ['retired'] as const;
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
