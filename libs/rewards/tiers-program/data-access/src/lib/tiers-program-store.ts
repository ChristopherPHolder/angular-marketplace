import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Levels members climb, and what each one gives. */
@Service()
export class TiersProgramStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'rewards/tiers-program';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  protected override readonly moves = ['retired'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
