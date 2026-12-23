import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_STATUSES,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';

/** How many jobs there are of each kind and what they add up to. */
@Component({
  selector: 'entity-job-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-breakdown.html',
  styleUrl: './job-breakdown.scss',
})
export class JobBreakdown {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'team' | 'kind' | 'workplace'>(
    'status',
  );
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? JOB_STATUSES
        : by === 'team'
          ? JOB_TEAM_OPTIONS
          : by === 'kind'
            ? JOB_KIND_OPTIONS
            : JOB_WORKPLACE_OPTIONS;
    const all = this.jobs();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.payFrom?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () => this.jobs().find((one) => one.payFrom)?.payFrom?.currency ?? 'EUR',
  );
}
