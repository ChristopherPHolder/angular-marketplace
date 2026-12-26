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
export const REVENUE_METRICS = [
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'refunds', label: 'Paid back', unit: 'money' },
] as const;

/** What comes in. */
@Service()
export class RevenueStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/revenue';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly orders = moreOf(OrderLoader, { side: 'selling' });
  readonly order = oneOf(OrderLoader);

  /** The first number, split by listing. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('revenue', 'listing', range);
  }
}
