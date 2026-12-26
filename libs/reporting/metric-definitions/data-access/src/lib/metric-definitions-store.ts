import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';

/** One agreed meaning for every figure. */
@Service()
export class MetricDefinitionsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'reporting/metric-definitions';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly policies = moreOf(PolicyLoader);
  readonly policy = oneOf(PolicyLoader);
}
