import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';

/** The offers people subscribe to. */
@Service()
export class PlansStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'recurring/plans';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
}
