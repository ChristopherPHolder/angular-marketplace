import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Promotion,
  PromotionDraft,
} from '@marketplace/entities/promotion/model';
import {
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Places on the storefront that somebody books for a while. */
@Service()
export class SlotsStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'merchandising/slots';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly moves = ['active', 'paused', 'ended'] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}
