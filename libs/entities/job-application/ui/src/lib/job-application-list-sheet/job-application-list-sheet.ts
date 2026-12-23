import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** All applicants as one table for paper, with sums below. */
@Component({
  selector: 'entity-job-application-list-sheet',
  imports: [DatePipe, JobApplicationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './job-application-list-sheet.html',
  styleUrl: './job-application-list-sheet.scss',
})
export class JobApplicationListSheet {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
