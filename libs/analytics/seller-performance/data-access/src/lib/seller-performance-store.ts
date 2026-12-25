import { Service, inject } from '@angular/core';
import {
  NumberInParts,
  ReportStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { SalesStore } from '@marketplace/analytics/sales/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const SELLER_PERFORMANCE_METRICS = [
  { name: 'active-sellers', label: 'Active sellers', unit: 'number' },
  { name: 'answer-time', label: 'Hours to answer', unit: 'number' },
  { name: 'revenue', label: 'Revenue', unit: 'money' },
] as const;

/** How sellers are doing. */
@Service()
export class SellerPerformanceStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/seller-performance';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(SalesStore)];
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);

  /** The first number, split by seller. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('active-sellers', 'seller', range);
  }
}
