import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';

import { JobTitlePipe } from '../job-title-pipe';

/** All jobs as one table for paper, with sums below. */
@Component({
  selector: 'entity-job-list-sheet',
  imports: [DatePipe, JobTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-list-sheet.html',
  styleUrl: './job-list-sheet.scss',
})
export class JobListSheet {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.jobs();
    return {
      payFrom: all.reduce(
        (total, one) => total + (one.payFrom?.amount ?? 0),
        0,
      ),
      payTo: all.reduce((total, one) => total + (one.payTo?.amount ?? 0), 0),
    };
  });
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
  protected readonly JOB_WORKPLACE_OPTIONS = JOB_WORKPLACE_OPTIONS;
  protected readonly JOB_LEVEL_OPTIONS = JOB_LEVEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
