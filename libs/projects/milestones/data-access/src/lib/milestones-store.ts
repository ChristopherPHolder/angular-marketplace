import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** The dates a project must hit. */
@Service()
export class MilestonesStore extends KindStore<Goal, GoalDraft> {
  protected readonly domain = 'projects/milestones';
  protected readonly loader = inject(GoalLoader);
  protected readonly repository = inject(GoalRepository);
  protected override readonly moves = [
    'at-risk',
    'reached',
    'dropped',
  ] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
