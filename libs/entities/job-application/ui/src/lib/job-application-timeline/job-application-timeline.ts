import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Applicants in the order of applied, month by month. */
@Component({
  selector: 'entity-job-application-timeline',
  imports: [
    DatePipe,
    JobApplicationTitlePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './job-application-timeline.html',
  styleUrl: './job-application-timeline.scss',
})
export class JobApplicationTimeline {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.jobApplications()
      .filter((one) => one.appliedAt)
      .sort((a, b) => (a.appliedAt ?? '').localeCompare(b.appliedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, JobApplication[]>();
    for (const one of dated) {
      const month = (one.appliedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;
}
