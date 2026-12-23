import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AbuseReport } from '@marketplace/entities/abuse-report/model';

import { AbuseReportBoard } from '../abuse-report-board/abuse-report-board';
import { AbuseReportMonth } from '../abuse-report-month/abuse-report-month';
import { AbuseReportTimeline } from '../abuse-report-timeline/abuse-report-timeline';
import { AbuseReportComparison } from '../abuse-report-comparison/abuse-report-comparison';
import { AbuseReportBreakdown } from '../abuse-report-breakdown/abuse-report-breakdown';
import { AbuseReportListSheet } from '../abuse-report-list-sheet/abuse-report-list-sheet';
import { AbuseReportBulk } from '../abuse-report-bulk/abuse-report-bulk';

/** The reports of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-abuse-report-ways',
  imports: [
    AbuseReportBoard,
    AbuseReportBreakdown,
    AbuseReportBulk,
    AbuseReportComparison,
    AbuseReportListSheet,
    AbuseReportMonth,
    AbuseReportTimeline,
    TextPipe,
  ],
  templateUrl: './abuse-report-ways.html',
  styleUrl: './abuse-report-ways.scss',
})
export class AbuseReportWays {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: AbuseReport['status'];
  }>();

  protected readonly way = signal('list');
}
