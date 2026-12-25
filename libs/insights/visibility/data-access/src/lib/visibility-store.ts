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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const VISIBILITY_METRICS = [
  { name: 'impressions', label: 'Times shown', unit: 'number' },
  { name: 'position', label: 'Average place', unit: 'number' },
  { name: 'click-rate', label: 'Clicks per 100', unit: 'number' },
] as const;

/** How often listings are seen. */
@Service()
export class VisibilityStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/visibility';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);

  /** The first number, split by place. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('impressions', 'place', range);
  }
}
