import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';

import { ReportLabel } from '../report-label/report-label';
import { ReportTitlePipe } from '../report-title-pipe';

/** One report on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-report-print-sheet',
  imports: [DatePipe, NumberPipe, ReportLabel, ReportTitlePipe, TextPipe],
  templateUrl: './report-print-sheet.html',
  styleUrl: './report-print-sheet.scss',
})
export class ReportPrintSheet {
  readonly report = input.required<Report>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
