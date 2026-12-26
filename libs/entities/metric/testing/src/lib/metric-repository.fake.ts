import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { MetricRepository } from '@marketplace/entities/metric/data-access';
import {
  Metric,
  MetricDraft,
  METRIC_KIND,
} from '@marketplace/entities/metric/model';
import { metricMother } from './metric.mother';

/** Keeps numbers in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class MetricRepositoryFake extends KindRepositoryFake<
  Metric,
  MetricDraft
> {
  readonly kind = METRIC_KIND;
  protected readonly mother = metricMother;
}

export function provideMetricRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MetricRepositoryFake,
    { provide: MetricRepository, useExisting: MetricRepositoryFake },
  ]);
}
