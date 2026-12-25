import { ResourceRef, inject } from '@angular/core';
import { Reports } from '@marketplace/core/reporting/data-access';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
} from '@marketplace/core/reporting/util';
import { Thing } from '@marketplace/core/kinds/util';
import { KindStore } from './kind-store';

/** A number in parts, such as `views` by `source`. */
export type NumberInParts = ResourceRef<readonly BreakdownPart[] | undefined>;

/** What an area with numbers of its own does, beside keeping its things. */
export abstract class ReportStore<T extends Thing, Draft> extends KindStore<
  T,
  Draft
> {
  protected readonly reports = inject(Reports);

  /** One number, day by day. Call it where `inject()` works. */
  report(
    name: string,
    range: () => DateRange,
  ): ResourceRef<MetricReport | undefined> {
    return this.reports.metric(name, range);
  }
}
