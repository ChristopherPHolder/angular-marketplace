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
import { UserLoader } from '@marketplace/entities/user/data-access';
import { DateRange } from '@marketplace/core/reporting/util';

/** The numbers this is about, the most telling one first. */
export const CUSTOMERS_METRICS = [
  { name: 'buyers', label: 'Buyers', unit: 'number' },
  { name: 'repeat-buyers', label: 'Came back', unit: 'number' },
] as const;

/** Who buys. */
@Service()
export class CustomersStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/customers';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);

  /** The first number, split by country. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('buyers', 'country', range);
  }
}
