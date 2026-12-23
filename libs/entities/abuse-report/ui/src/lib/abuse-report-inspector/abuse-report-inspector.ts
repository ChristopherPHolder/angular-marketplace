import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { AbuseReport } from '@marketplace/entities/abuse-report/model';

import { AbuseReportDetailPanel } from '../abuse-report-detail-panel/abuse-report-detail-panel';
import { AbuseReportPrintSheet } from '../abuse-report-print-sheet/abuse-report-print-sheet';
import { AbuseReportQuickEdit } from '../abuse-report-quick-edit/abuse-report-quick-edit';
import { AbuseReportActivity } from '../abuse-report-activity/abuse-report-activity';
import { AbuseReportFlow } from '../abuse-report-flow/abuse-report-flow';

/** More ways to look at one report. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-abuse-report-inspector',
  imports: [
    AbuseReportActivity,
    AbuseReportDetailPanel,
    AbuseReportFlow,
    AbuseReportPrintSheet,
    AbuseReportQuickEdit,
    TextPipe,
  ],
  templateUrl: './abuse-report-inspector.html',
  styleUrl: './abuse-report-inspector.scss',
})
export class AbuseReportInspector {
  readonly abuseReport = input.required<AbuseReport>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<AbuseReport>>();

  protected readonly way = signal('');
}
