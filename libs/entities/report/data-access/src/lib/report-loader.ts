import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Report } from '@marketplace/entities/report/model';
import { ReportRepository } from './report-repository';

/** Loads reports for a page, and follows what is asked for. */
@Service()
export class ReportLoader extends KindLoader<Report> {
  protected readonly repository = inject(ReportRepository);
}
