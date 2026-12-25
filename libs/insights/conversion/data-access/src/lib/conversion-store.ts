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
import { TrafficStore } from '@marketplace/insights/traffic/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const CONVERSION_METRICS = [
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'bag-adds', label: 'Put in a bag', unit: 'number' },
  { name: 'conversion', label: 'Orders per 100 views', unit: 'number' },
] as const;

/** How many visitors buy. */
@Service()
export class ConversionStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/conversion';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(TrafficStore)];
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);

  /** The first number, split by step. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('orders', 'step', range);
  }
}
