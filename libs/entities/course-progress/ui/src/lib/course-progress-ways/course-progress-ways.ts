import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressBoard } from '../course-progress-board/course-progress-board';
import { CourseProgressMonth } from '../course-progress-month/course-progress-month';
import { CourseProgressTimeline } from '../course-progress-timeline/course-progress-timeline';
import { CourseProgressComparison } from '../course-progress-comparison/course-progress-comparison';
import { CourseProgressBreakdown } from '../course-progress-breakdown/course-progress-breakdown';
import { CourseProgressFigures } from '../course-progress-figures/course-progress-figures';
import { CourseProgressListSheet } from '../course-progress-list-sheet/course-progress-list-sheet';
import { CourseProgressBulk } from '../course-progress-bulk/course-progress-bulk';

/** The progress in courses of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-course-progress-ways',
  imports: [
    CourseProgressBoard,
    CourseProgressBreakdown,
    CourseProgressBulk,
    CourseProgressComparison,
    CourseProgressFigures,
    CourseProgressListSheet,
    CourseProgressMonth,
    CourseProgressTimeline,
    TextPipe,
  ],
  templateUrl: './course-progress-ways.html',
  styleUrl: './course-progress-ways.scss',
})
export class CourseProgressWays {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: CourseProgress['status'];
  }>();

  protected readonly way = signal('list');
}
