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
export const TRAFFIC_METRICS = [
  { name: 'views', label: 'Views', unit: 'number' },
  { name: 'visitors', label: 'Visitors', unit: 'number' },
  { name: 'time-on-page', label: 'Seconds on a page', unit: 'number' },
] as const;

/** Who comes by. */
@Service()
export class TrafficStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/traffic';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);

  /** The first number, split by source. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('views', 'source', range);
  }
}
