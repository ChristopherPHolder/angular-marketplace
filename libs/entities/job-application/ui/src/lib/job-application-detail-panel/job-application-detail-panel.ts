import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Everything about one applicant beside a list, in groups that fold. */
@Component({
  selector: 'entity-job-application-detail-panel',
  imports: [DatePipe, JobApplicationTitlePipe, TextPipe],
  templateUrl: './job-application-detail-panel.html',
  styleUrl: './job-application-detail-panel.scss',
})
export class JobApplicationDetailPanel {
  readonly jobApplication = input.required<JobApplication>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.jobApplication().id);
    this.copied.set(true);
  }
}
