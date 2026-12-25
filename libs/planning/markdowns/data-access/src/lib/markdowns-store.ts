import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  PriceList,
  PriceListDraft,
} from '@marketplace/entities/price-list/model';
import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Lowering prices so old stock sells. */
@Service()
export class MarkdownsStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'planning/markdowns';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  protected override readonly moves = ['active', 'expired'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
