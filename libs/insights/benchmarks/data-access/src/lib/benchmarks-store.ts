import { Service, inject } from '@angular/core';
import { ReportStore } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { RevenueStore } from '@marketplace/insights/revenue/data-access';

/** The numbers this is about, the most telling one first. */
export const BENCHMARKS_METRICS = [
  { name: 'price-index', label: 'Price against others', unit: 'number' },
  { name: 'answer-time', label: 'Hours to answer', unit: 'number' },
] as const;

/** How a seller compares. */
@Service()
export class BenchmarksStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/benchmarks';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [
    inject(VisibilityStore),
    inject(RevenueStore),
  ];
}
