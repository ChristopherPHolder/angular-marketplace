import { Service, inject } from '@angular/core';
import {
  NumberInParts,
  ReportStore,
} from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const FUNNELS_METRICS = [
  { name: 'started', label: 'Started', unit: 'number' },
  { name: 'finished', label: 'Finished', unit: 'number' },
] as const;

/** Step by step to a sale. */
@Service()
export class FunnelsStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/funnels';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);

  /** The first number, split by step. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('started', 'step', range);
  }
}
