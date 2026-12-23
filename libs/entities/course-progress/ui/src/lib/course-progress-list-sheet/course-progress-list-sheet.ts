import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** All progress in courses as one table for paper, with sums below. */
@Component({
  selector: 'entity-course-progress-list-sheet',
  imports: [CourseProgressTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './course-progress-list-sheet.html',
  styleUrl: './course-progress-list-sheet.scss',
})
export class CourseProgressListSheet {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.courseProgresses();
    return {
      lessonsDone: all.reduce(
        (total, one) => total + (one.lessonsDone ?? 0),
        0,
      ),
      lessons: all.reduce((total, one) => total + (one.lessons ?? 0), 0),
      minutesSpent: all.reduce(
        (total, one) => total + (one.minutesSpent ?? 0),
        0,
      ),
    };
  });

  protected print(): void {
    globalThis.print?.();
  }
}
