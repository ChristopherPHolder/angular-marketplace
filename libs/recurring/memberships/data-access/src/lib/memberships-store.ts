import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Plan, PlanDraft } from '@marketplace/entities/plan/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Tiers that give members more. */
@Service()
export class MembershipsStore extends KindStore<Plan, PlanDraft> {
  protected readonly domain = 'recurring/memberships';
  protected readonly loader = inject(PlanLoader);
  protected readonly repository = inject(PlanRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
