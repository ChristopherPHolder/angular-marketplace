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
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const SALES_METRICS = [
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'average-order', label: 'Average order', unit: 'money' },
] as const;

/** What is sold on a market. */
@Service()
export class SalesStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/sales';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);

  /** The first number, split by category. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('revenue', 'category', range);
  }
}
