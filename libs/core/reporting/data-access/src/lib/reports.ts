import { ResourceRef, Service, inject, resource } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
} from '@marketplace/core/reporting/util';

/** What to look at, and of whom: `{ seller: 'demo:4' }`. */
export type ReportScope = Readonly<Record<string, string>>;

/** The numbers behind reports. Call these where `inject()` works. */
@Service()
export class Reports {
  private readonly api = inject(ApiClient);

  /** One number over a period, such as `views`. Follows the range. */
  metric(
    metric: string,
    range: () => DateRange,
    scope: ReportScope = {},
  ): ResourceRef<MetricReport | undefined> {
    return this.load<MetricReport>(`reports/${metric}`, range, scope);
  }

  /** The same number in parts, such as `views` by `country`. */
  breakdown(
    metric: string,
    by: string,
    range: () => DateRange,
    scope: ReportScope = {},
  ): ResourceRef<readonly BreakdownPart[] | undefined> {
    return this.load(`reports/${metric}/by/${by}`, range, scope);
  }

  private load<T>(path: string, range: () => DateRange, scope: ReportScope) {
    const { from, to } = range();
    const about = Object.entries(scope).flat().join(':');
    return resource<T, DateRange>({
      id: `${path}:${about}:${from}:${to}`,
      params: range,
      loader: ({ params }) => this.api.get<T>(path, { ...params, ...scope }),
    });
  }
}
