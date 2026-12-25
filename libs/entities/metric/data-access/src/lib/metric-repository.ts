import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Metric,
  MetricDraft,
  METRIC_KIND,
} from '@marketplace/entities/metric/model';

/** The numbers of the current market, from our own backend. */
@Service()
export class MetricRepository extends KindRepository<Metric, MetricDraft> {
  readonly kind = METRIC_KIND;
}
