import { Service, inject } from '@angular/core';
import {
  ReportStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** The numbers this is about, the most telling one first. */
export const COHORTS_METRICS = [
  { name: 'returning', label: 'Came back', unit: 'number' },
  { name: 'sign-ups', label: 'New accounts', unit: 'number' },
] as const;

/** Who stays. */
@Service()
export class CohortsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/cohorts';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
