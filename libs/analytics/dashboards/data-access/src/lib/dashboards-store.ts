import { Service, inject } from '@angular/core';
import { ReportStore } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';

/** The numbers this is about, the most telling one first. */
export const DASHBOARDS_METRICS = [
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'visitors', label: 'Visitors', unit: 'number' },
  { name: 'orders', label: 'Orders', unit: 'number' },
] as const;

/** Numbers on one page. */
@Service()
export class DashboardsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/dashboards';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
}
