import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Report,
  ReportDraft,
  REPORT_KIND,
} from '@marketplace/entities/report/model';

/** The reports of the current market, from our own backend. */
@Service()
export class ReportRepository extends KindRepository<Report, ReportDraft> {
  readonly kind = REPORT_KIND;
}
