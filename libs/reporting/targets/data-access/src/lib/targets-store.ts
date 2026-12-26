import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';
import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Numbers the teams aim for. */
@Service()
export class TargetsStore extends KindStore<Goal, GoalDraft> {
  protected readonly domain = 'reporting/targets';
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
