import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_STATUSES,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** Reports in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-abuse-report-board',
  imports: [AbuseReportTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './abuse-report-board.html',
  styleUrl: './abuse-report-board.scss',
})
export class AbuseReportBoard {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ABUSE_REPORT_STATUSES.map((status) => {
      const all = this.abuseReports().filter(
        (one) => one.status === status.value,
      );
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABUSE_REPORT_SUBJECT_OPTIONS =
    ABUSE_REPORT_SUBJECT_OPTIONS;
  protected readonly ABUSE_REPORT_REASON_OPTIONS = ABUSE_REPORT_REASON_OPTIONS;
}
