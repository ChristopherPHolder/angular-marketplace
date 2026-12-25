import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft, GOAL_KIND } from '@marketplace/entities/goal/model';

/** The goals of the current market, from our own backend. */
@Service()
export class GoalRepository extends KindRepository<Goal, GoalDraft> {
  readonly kind = GOAL_KIND;
}
