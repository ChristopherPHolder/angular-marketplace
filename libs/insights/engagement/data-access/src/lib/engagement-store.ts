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
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** The numbers this is about, the most telling one first. */
export const ENGAGEMENT_METRICS = [
  { name: 'favorites', label: 'Saved', unit: 'number' },
  { name: 'questions', label: 'Questions', unit: 'number' },
  { name: 'shares', label: 'Shared', unit: 'number' },
] as const;

/** What people do on a listing. */
@Service()
export class EngagementStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/engagement';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);
}
