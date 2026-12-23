import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Report } from '@marketplace/entities/report/model';

/** What people look for in a report. Every larger view has it in it. */
@Component({
  selector: 'entity-report-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './report-highlight.html',
  styleUrl: './report-highlight.scss',
})
export class ReportHighlight {
  readonly report = input.required<Report>();
}
