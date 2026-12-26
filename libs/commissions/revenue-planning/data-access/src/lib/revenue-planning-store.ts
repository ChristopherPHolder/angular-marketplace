import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** What we expect to earn, and what would change it. */
@Service()
export class RevenuePlanningStore extends KindStore<Goal, GoalDraft> {
  protected readonly domain = 'commissions/revenue-planning';
  protected readonly loader = inject(GoalLoader);
  protected readonly repository = inject(GoalRepository);
  protected override readonly moves = [
    'at-risk',
    'reached',
    'dropped',
  ] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
