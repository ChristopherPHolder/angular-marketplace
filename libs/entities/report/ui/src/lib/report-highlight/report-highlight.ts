import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Report } from '@marketplace/entities/report/model';

/** What people look for in a report. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-report-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './report-highlight.html',
})
export class ReportHighlight {
  readonly report = input.required<Report>();
}
