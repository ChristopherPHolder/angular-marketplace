import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Report } from '@marketplace/entities/report/model';

import { ReportBoard } from '../report-board/report-board';
import { ReportMonth } from '../report-month/report-month';
import { ReportTimeline } from '../report-timeline/report-timeline';
import { ReportComparison } from '../report-comparison/report-comparison';
import { ReportBreakdown } from '../report-breakdown/report-breakdown';
import { ReportListSheet } from '../report-list-sheet/report-list-sheet';
import { ReportBulk } from '../report-bulk/report-bulk';

/** The reports of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-report-ways',
  imports: [
    ReportBoard,
    ReportBreakdown,
    ReportBulk,
    ReportComparison,
    ReportListSheet,
    ReportMonth,
    ReportTimeline,
    TextPipe,
  ],
  templateUrl: './report-ways.html',
  styleUrl: './report-ways.scss',
})
export class ReportWays {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Report['status'];
  }>();

  protected readonly way = signal('list');
}
