import { Pipe, PipeTransform } from '@angular/core';
import { Report, reportTitle } from '@marketplace/entities/report/model';

/** What it is called: `{{ report | reportTitle }}`. Nothing while there is none. */
@Pipe({ name: 'reportTitle' })
export class ReportTitlePipe implements PipeTransform {
  transform(report: Report | null | undefined): string {
    return report ? reportTitle(report) : '';
  }
}
