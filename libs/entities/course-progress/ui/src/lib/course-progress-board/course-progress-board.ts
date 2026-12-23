import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
} from '@marketplace/entities/course-progress/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Progress in courses in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-course-progress-board',
  imports: [
    CourseProgressTitlePipe,
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-progress-board.html',
  styleUrl: './course-progress-board.scss',
})
export class CourseProgressBoard {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    COURSE_PROGRESS_STATUSES.map((status) => {
      const all = this.courseProgresses().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.lessonsDone ?? 0), 0),
      };
    }),
  );
}
