import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';

/** What delivering costs. */
@Service()
export class CostsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'fleet/costs';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
}
