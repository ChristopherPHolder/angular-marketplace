import { Service, inject } from '@angular/core';
import {
  ReportStore,
  moreOf,
  oneOf,
} from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { RevenueStore } from '@marketplace/insights/revenue/data-access';
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** The numbers this is about, the most telling one first. */
export const FORECASTS_METRICS = [
  { name: 'demand', label: 'Expected searches', unit: 'number' },
  { name: 'supply', label: 'Expected listings', unit: 'number' },
] as const;

/** What people will want next. */
@Service()
export class ForecastsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/forecasts';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(RevenueStore)];
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}
