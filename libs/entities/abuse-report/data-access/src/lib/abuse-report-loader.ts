import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { AbuseReportRepository } from './abuse-report-repository';

/** Loads reports for a page, and follows what is asked for. */
@Service()
export class AbuseReportLoader extends KindLoader<AbuseReport> {
  protected readonly repository = inject(AbuseReportRepository);
}
