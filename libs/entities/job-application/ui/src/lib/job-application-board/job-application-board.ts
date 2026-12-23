import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
  JobApplication,
} from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Applicants in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-job-application-board',
  imports: [
    DatePipe,
    JobApplicationTitlePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './job-application-board.html',
  styleUrl: './job-application-board.scss',
})
export class JobApplicationBoard {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    JOB_APPLICATION_STATUSES.map((status) => {
      const all = this.jobApplications().filter(
        (one) => one.status === status.value,
      );
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;
}
