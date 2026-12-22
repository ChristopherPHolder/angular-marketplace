import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';

/** What people look for in a report. Every larger view has it in it. */
@Component({
  selector: 'entity-abuse-report-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './abuse-report-highlight.html',
  styleUrl: './abuse-report-highlight.scss',
})
export class AbuseReportHighlight {
  readonly abuseReport = input.required<AbuseReport>();
}
