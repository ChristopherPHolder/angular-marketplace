import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { JobApplication } from '@marketplace/entities/job-application/model';

import { JobApplicationBoard } from '../job-application-board/job-application-board';
import { JobApplicationMonth } from '../job-application-month/job-application-month';
import { JobApplicationTimeline } from '../job-application-timeline/job-application-timeline';
import { JobApplicationPlaces } from '../job-application-places/job-application-places';
import { JobApplicationComparison } from '../job-application-comparison/job-application-comparison';
import { JobApplicationBreakdown } from '../job-application-breakdown/job-application-breakdown';
import { JobApplicationListSheet } from '../job-application-list-sheet/job-application-list-sheet';
import { JobApplicationBulk } from '../job-application-bulk/job-application-bulk';

/** The applicants of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-job-application-ways',
  imports: [
    JobApplicationBoard,
    JobApplicationBreakdown,
    JobApplicationBulk,
    JobApplicationComparison,
    JobApplicationListSheet,
    JobApplicationMonth,
    JobApplicationPlaces,
    JobApplicationTimeline,
    TextPipe,
  ],
  templateUrl: './job-application-ways.html',
  styleUrl: './job-application-ways.scss',
})
export class JobApplicationWays {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: JobApplication['status'];
  }>();

  protected readonly way = signal('list');
}
