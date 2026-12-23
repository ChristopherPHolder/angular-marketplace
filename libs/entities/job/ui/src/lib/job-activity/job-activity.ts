import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Job } from '@marketplace/entities/job/model';

import { JobTitlePipe } from '../job-title-pipe';

/** What happened to one job and what is still ahead, from its dates. */
@Component({
  selector: 'entity-job-activity',
  imports: [DatePipe, JobTitlePipe, NumberPipe, TextPipe],
  templateUrl: './job-activity.html',
  styleUrl: './job-activity.scss',
})
export class JobActivity {
  readonly job = input.required<Job>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Starts', at: this.job().startsAt },
      { label: 'Published', at: this.job().publishedAt },
      { label: 'Apply until', at: this.job().closesAt },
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
