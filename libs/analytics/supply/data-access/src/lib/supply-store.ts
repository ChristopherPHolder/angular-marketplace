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
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const SUPPLY_METRICS = [
  { name: 'new-listings', label: 'New listings', unit: 'number' },
  { name: 'searches', label: 'Searches', unit: 'number' },
  { name: 'sell-through', label: 'Sold per 100 listed', unit: 'number' },
] as const;

/** Whether there is enough of everything. */
@Service()
export class SupplyStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/supply';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);

  /** The first number, split by category. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('new-listings', 'category', range);
  }
}
