import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Levels that reward good selling. */
@Service()
export class SellerTiersStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'seller-relations/seller-tiers';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['offered', 'retired'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
