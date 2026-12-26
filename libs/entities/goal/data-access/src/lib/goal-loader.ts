import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Goal } from '@marketplace/entities/goal/model';
import { GoalRepository } from './goal-repository';

/** Loads goals for a page, and follows what is asked for. */
@Service()
export class GoalLoader extends KindLoader<Goal> {
  protected readonly repository = inject(GoalRepository);
}
