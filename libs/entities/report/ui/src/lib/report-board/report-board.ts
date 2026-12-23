import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_STATUSES,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportTitlePipe } from '../report-title-pipe';

/** Reports in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-report-board',
  imports: [MarketLink, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-board.html',
  styleUrl: './report-board.scss',
})
export class ReportBoard {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    REPORT_STATUSES.map((status) => {
      const all = this.reports().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.rows ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;
}
