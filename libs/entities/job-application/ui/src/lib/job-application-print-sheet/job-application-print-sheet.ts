import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';

import { JobApplicationLabel } from '../job-application-label/job-application-label';
import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** One applicant on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-job-application-print-sheet',
  imports: [DatePipe, JobApplicationLabel, JobApplicationTitlePipe, TextPipe],
  templateUrl: './job-application-print-sheet.html',
  styleUrl: './job-application-print-sheet.scss',
})
export class JobApplicationPrintSheet {
  readonly jobApplication = input.required<JobApplication>();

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
