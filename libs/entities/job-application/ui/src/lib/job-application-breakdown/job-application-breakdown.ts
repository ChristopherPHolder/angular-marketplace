import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JOB_APPLICATION_STATUSES,
  JobApplication,
} from '@marketplace/entities/job-application/model';

/** How many applicants there are of each kind. */
@Component({
  selector: 'entity-job-application-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './job-application-breakdown.html',
  styleUrl: './job-application-breakdown.scss',
})
export class JobApplicationBreakdown {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'source'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? JOB_APPLICATION_STATUSES
        : JOB_APPLICATION_SOURCE_OPTIONS;
    const all = this.jobApplications();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
      };
    });
  });
}
