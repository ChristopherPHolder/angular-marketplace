import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';

import { ReportTitlePipe } from '../report-title-pipe';

/** Everything about one report beside a list, in groups that fold. */
@Component({
  selector: 'entity-report-detail-panel',
  imports: [DatePipe, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-detail-panel.html',
  styleUrl: './report-detail-panel.scss',
})
export class ReportDetailPanel {
  readonly report = input.required<Report>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.report().id);
    this.copied.set(true);
  }
}
