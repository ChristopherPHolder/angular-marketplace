import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Metric } from '@marketplace/entities/metric/model';
import { MetricRepository } from './metric-repository';

/** Loads numbers for a page, and follows what is asked for. */
@Service()
export class MetricLoader extends KindLoader<Metric> {
  protected readonly repository = inject(MetricRepository);
}
