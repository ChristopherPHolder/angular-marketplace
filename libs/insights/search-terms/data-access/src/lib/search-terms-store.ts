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
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const SEARCH_TERMS_METRICS = [
  { name: 'searches', label: 'Searches', unit: 'number' },
  { name: 'search-clicks', label: 'Clicks from search', unit: 'number' },
] as const;

/** What people typed before they came. */
@Service()
export class SearchTermsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/search-terms';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(VisibilityStore)];
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);

  /** The first number, split by term. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('searches', 'term', range);
  }

  /** What people searched for without finding anything. */
  missed(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('missed-searches', 'term', range);
  }
}
