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
import { VisibilityStore } from '@marketplace/insights/visibility/data-access';
import { ConversionStore } from '@marketplace/insights/conversion/data-access';
import { CampaignLoader } from '@marketplace/entities/campaign/data-access';

/** The numbers this is about, the most telling one first. */
export const AD_IMPACT_METRICS = [
  { name: 'ad-orders', label: 'Orders from ads', unit: 'number' },
  { name: 'ad-spend', label: 'Spent on ads', unit: 'money' },
] as const;

/** What ads bring. */
@Service()
export class AdImpactStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/ad-impact';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [
    inject(VisibilityStore),
    inject(ConversionStore),
  ];
  readonly campaigns = moreOf(CampaignLoader, { side: 'selling' });
  readonly campaign = oneOf(CampaignLoader);
}
