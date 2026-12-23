import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';

import { JobTitlePipe } from '../job-title-pipe';

/** Everything about one job beside a list, in groups that fold. */
@Component({
  selector: 'entity-job-detail-panel',
  imports: [DatePipe, JobTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-detail-panel.html',
  styleUrl: './job-detail-panel.scss',
})
export class JobDetailPanel {
  readonly job = input.required<Job>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_TEAM_OPTIONS = JOB_TEAM_OPTIONS;
  protected readonly JOB_KIND_OPTIONS = JOB_KIND_OPTIONS;
  protected readonly JOB_WORKPLACE_OPTIONS = JOB_WORKPLACE_OPTIONS;
  protected readonly JOB_LEVEL_OPTIONS = JOB_LEVEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.job().id);
    this.copied.set(true);
  }
}
