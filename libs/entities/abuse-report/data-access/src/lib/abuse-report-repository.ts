import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
  ABUSE_REPORT_KIND,
} from '@marketplace/entities/abuse-report/model';

/** The reports of the current market, from our own backend. */
@Service()
export class AbuseReportRepository extends KindRepository<
  AbuseReport,
  AbuseReportDraft
> {
  readonly kind = ABUSE_REPORT_KIND;
}
