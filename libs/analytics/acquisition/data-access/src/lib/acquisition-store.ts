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
export const ACQUISITION_METRICS = [
  { name: 'new-visitors', label: 'New visitors', unit: 'number' },
  { name: 'sign-ups', label: 'New accounts', unit: 'number' },
  { name: 'cost-per-account', label: 'Cost of an account', unit: 'money' },
] as const;

/** Where people come from. */
@Service()
export class AcquisitionStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'analytics/acquisition';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);

  /** The first number, split by channel. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('new-visitors', 'channel', range);
  }
}
