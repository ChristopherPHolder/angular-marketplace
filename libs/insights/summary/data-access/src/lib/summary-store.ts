import { Service, inject } from '@angular/core';
import {
  NumberInParts,
  ReportStore,
} from '@marketplace/core/kinds/data-access';
import { DateRange } from '@marketplace/core/reporting/util';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { TrafficStore } from '@marketplace/insights/traffic/data-access';
import { RevenueStore } from '@marketplace/insights/revenue/data-access';

/** The numbers this is about, the most telling one first. */
export const SUMMARY_METRICS = [
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'views', label: 'Views', unit: 'number' },
  { name: 'rating', label: 'Rating', unit: 'number' },
] as const;

/** How a seller is doing, in one page. */
@Service()
export class SummaryStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/summary';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [
    inject(VisibilityStore),
    inject(TrafficStore),
    inject(RevenueStore),
  ];

  /** A number in parts, such as `revenue` by `listing`. */
  parts(metric: string, by: string, range: () => DateRange): NumberInParts {
    return this.reports.breakdown(metric, by, range);
  }
}
