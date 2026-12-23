import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_STATUSES,
  JOB_TEAM_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobTitlePipe } from '../job-title-pipe';

/** Jobs in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-job-board',
  imports: [JobTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-board.html',
  styleUrl: './job-board.scss',
})
export class JobBoard {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    JOB_STATUSES.map((status) => {
      const all = this.jobs().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.payFrom?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.jobs().find((one) => one.payFrom)?.payFrom?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly JOB_TEAM_OPTIONS = JOB_TEAM_OPTIONS;
  protected readonly JOB_KIND_OPTIONS = JOB_KIND_OPTIONS;
}
