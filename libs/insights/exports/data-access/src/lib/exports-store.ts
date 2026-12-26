import { Service, inject } from '@angular/core';
import { ReportStore } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';

/** The numbers this is about, the most telling one first. */
export const EXPORTS_METRICS = [
  { name: 'exports', label: 'Files made', unit: 'number' },
] as const;

/** Numbers to take away. */
@Service()
export class ExportsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/exports';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
}
