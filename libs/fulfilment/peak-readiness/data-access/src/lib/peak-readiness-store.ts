import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Getting ready for the busiest weeks. */
@Service()
export class PeakReadinessStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'fulfilment/peak-readiness';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['retired'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
