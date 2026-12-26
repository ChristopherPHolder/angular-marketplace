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
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const SERVICE_QUALITY_METRICS = [
  { name: 'cases', label: 'Cases', unit: 'number' },
  { name: 'claims', label: 'Claims', unit: 'number' },
  { name: 'answer-time', label: 'Hours to answer', unit: 'number' },
] as const;

/** How well people are looked after. */
@Service()
export class ServiceQualityStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/service-quality';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly claims = moreOf(ClaimLoader);
  readonly claim = oneOf(ClaimLoader);

  /** The first number, split by reason. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('cases', 'reason', range);
  }
}
