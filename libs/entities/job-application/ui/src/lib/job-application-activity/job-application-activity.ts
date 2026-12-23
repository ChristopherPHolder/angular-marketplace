import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { JobApplication } from '@marketplace/entities/job-application/model';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** What happened to one applicant and what is still ahead, from its dates. */
@Component({
  selector: 'entity-job-application-activity',
  imports: [DatePipe, JobApplicationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './job-application-activity.html',
  styleUrl: './job-application-activity.scss',
})
export class JobApplicationActivity {
  readonly jobApplication = input.required<JobApplication>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Applied', at: this.jobApplication().appliedAt },
      { label: 'Last step', at: this.jobApplication().updatedAt },
      { label: 'Will be deleted', at: this.jobApplication().deleteAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
