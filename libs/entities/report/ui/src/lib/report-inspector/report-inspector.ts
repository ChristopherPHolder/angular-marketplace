import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Report } from '@marketplace/entities/report/model';

import { ReportDetailPanel } from '../report-detail-panel/report-detail-panel';
import { ReportPrintSheet } from '../report-print-sheet/report-print-sheet';
import { ReportQuickEdit } from '../report-quick-edit/report-quick-edit';
import { ReportActivity } from '../report-activity/report-activity';
import { ReportFlow } from '../report-flow/report-flow';

/** More ways to look at one report. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-report-inspector',
  imports: [
    ReportActivity,
    ReportDetailPanel,
    ReportFlow,
    ReportPrintSheet,
    ReportQuickEdit,
    TextPipe,
  ],
  templateUrl: './report-inspector.html',
  styleUrl: './report-inspector.scss',
})
export class ReportInspector {
  readonly report = input.required<Report>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Report>>();

  protected readonly way = signal('');
}
