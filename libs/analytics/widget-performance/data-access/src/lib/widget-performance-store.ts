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
import { FunnelsStore } from '@marketplace/analytics/funnels/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const WIDGET_PERFORMANCE_METRICS = [
  { name: 'widget-views', label: 'Seen', unit: 'number' },
  { name: 'widget-clicks', label: 'Clicked', unit: 'number' },
] as const;

/** What each part of a page brings. */
@Service()
export class WidgetPerformanceStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/widget-performance';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(FunnelsStore)];
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);

  /** The first number, split by widget. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('widget-views', 'widget', range);
  }
}
