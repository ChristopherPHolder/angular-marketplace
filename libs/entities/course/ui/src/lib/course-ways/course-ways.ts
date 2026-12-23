import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Course } from '@marketplace/entities/course/model';

import { CourseBoard } from '../course-board/course-board';
import { CourseMonth } from '../course-month/course-month';
import { CourseTimeline } from '../course-timeline/course-timeline';
import { CourseComparison } from '../course-comparison/course-comparison';
import { CourseBreakdown } from '../course-breakdown/course-breakdown';
import { CourseFigures } from '../course-figures/course-figures';
import { CourseWall } from '../course-wall/course-wall';
import { CourseListSheet } from '../course-list-sheet/course-list-sheet';
import { CourseBulk } from '../course-bulk/course-bulk';

/** The courses of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-course-ways',
  imports: [
    CourseBoard,
    CourseBreakdown,
    CourseBulk,
    CourseComparison,
    CourseFigures,
    CourseListSheet,
    CourseMonth,
    CourseTimeline,
    CourseWall,
    TextPipe,
  ],
  templateUrl: './course-ways.html',
  styleUrl: './course-ways.scss',
})
export class CourseWays {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Course['status'];
  }>();

  protected readonly way = signal('list');
}
