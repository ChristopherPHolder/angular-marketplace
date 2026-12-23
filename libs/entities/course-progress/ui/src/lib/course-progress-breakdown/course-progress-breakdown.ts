import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
} from '@marketplace/entities/course-progress/model';

/** How many progress in courses there are of each kind and what they add up to. */
@Component({
  selector: 'entity-course-progress-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-progress-breakdown.html',
  styleUrl: './course-progress-breakdown.scss',
})
export class CourseProgressBreakdown {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      COURSE_PROGRESS_STATUSES;
    const all = this.courseProgresses();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.lessonsDone ?? 0), 0),
      };
    });
  });
}
