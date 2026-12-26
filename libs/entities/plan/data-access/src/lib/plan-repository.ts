import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft, PLAN_KIND } from '@marketplace/entities/plan/model';

/** The plans of the current market, from our own backend. */
@Service()
export class PlanRepository extends KindRepository<Plan, PlanDraft> {
  readonly kind = PLAN_KIND;
}
