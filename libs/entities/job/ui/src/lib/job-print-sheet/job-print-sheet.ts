import { Component, input } from '@angular/core';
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

import { JobLabel } from '../job-label/job-label';
import { JobTitlePipe } from '../job-title-pipe';

/** One job on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-job-print-sheet',
  imports: [DatePipe, JobLabel, JobTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './job-print-sheet.html',
  styleUrl: './job-print-sheet.scss',
})
export class JobPrintSheet {
  readonly job = input.required<Job>();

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
