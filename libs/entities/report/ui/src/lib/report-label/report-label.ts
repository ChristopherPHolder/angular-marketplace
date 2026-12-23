import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  REPORT_STATUSES,
  Report,
  reportOption,
} from '@marketplace/entities/report/model';

/** Where it stands, in a word and a color: draft, published, archived. */
@Component({
  selector: 'entity-report-label',
  imports: [Badge, TextPipe],
  templateUrl: './report-label.html',
  styleUrl: './report-label.scss',
})
export class ReportLabel {
  readonly report = input.required<Report>();

  protected readonly status = computed(() =>
    reportOption(REPORT_STATUSES, this.report().status),
  );
}
