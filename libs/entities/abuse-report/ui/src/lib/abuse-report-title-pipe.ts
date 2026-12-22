import { Pipe, PipeTransform } from '@angular/core';
import {
  AbuseReport,
  abuseReportTitle,
} from '@marketplace/entities/abuse-report/model';

/** What it is called: `{{ abuseReport | abuseReportTitle }}`. Nothing while there is none. */
@Pipe({ name: 'abuseReportTitle' })
export class AbuseReportTitlePipe implements PipeTransform {
  transform(abuseReport: AbuseReport | null | undefined): string {
    return abuseReport ? abuseReportTitle(abuseReport) : '';
  }
}
