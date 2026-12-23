import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Job } from '@marketplace/entities/job/model';

import { JobBoard } from '../job-board/job-board';
import { JobMonth } from '../job-month/job-month';
import { JobTimeline } from '../job-timeline/job-timeline';
import { JobPlaces } from '../job-places/job-places';
import { JobComparison } from '../job-comparison/job-comparison';
import { JobBreakdown } from '../job-breakdown/job-breakdown';
import { JobFigures } from '../job-figures/job-figures';
import { JobListSheet } from '../job-list-sheet/job-list-sheet';
import { JobBulk } from '../job-bulk/job-bulk';

/** The jobs of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-job-ways',
  imports: [
    JobBoard,
    JobBreakdown,
    JobBulk,
    JobComparison,
    JobFigures,
    JobListSheet,
    JobMonth,
    JobPlaces,
    JobTimeline,
    TextPipe,
  ],
  templateUrl: './job-ways.html',
  styleUrl: './job-ways.scss',
})
export class JobWays {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Job['status'];
  }>();

  protected readonly way = signal('list');
}
