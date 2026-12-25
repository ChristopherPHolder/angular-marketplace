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
import { SalesStore } from '@marketplace/analytics/sales/data-access';
import { SupplyStore } from '@marketplace/analytics/supply/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** The numbers this is about, the most telling one first. */
export const HEALTH_METRICS = [
  { name: 'visitors', label: 'Visitors', unit: 'number' },
  { name: 'orders', label: 'Orders', unit: 'number' },
  { name: 'new-listings', label: 'New listings', unit: 'number' },
  { name: 'open-claims', label: 'Open claims', unit: 'number' },
  { name: 'revenue', label: 'Revenue', unit: 'money' },
  { name: 'answer-time', label: 'Hours to answer', unit: 'number' },
] as const;

/** Whether a market is well. */
@Service()
export class HealthStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/health';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [
    inject(SalesStore),
    inject(SupplyStore),
  ];
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
