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
export const SEARCH_QUALITY_METRICS = [
  { name: 'searches', label: 'Searches', unit: 'number' },
  { name: 'empty-searches', label: 'Without results', unit: 'number' },
  { name: 'search-clicks', label: 'Clicks on results', unit: 'number' },
] as const;

/** Whether people find things. */
@Service()
export class SearchQualityStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/search-quality';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);

  /** The first number, split by term. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('searches', 'term', range);
  }
}
