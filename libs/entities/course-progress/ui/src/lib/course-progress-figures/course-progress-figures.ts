import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

/** The numbers of all progress in courses together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-course-progress-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-progress-figures.html',
  styleUrl: './course-progress-figures.scss',
})
export class CourseProgressFigures {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly lessonsDone = computed(() =>
    this.figure(
      this.courseProgresses().map((one) => one.lessonsDone),
      undefined,
    ),
  );
  protected readonly lessons = computed(() =>
    this.figure(
      this.courseProgresses().map((one) => one.lessons),
      undefined,
    ),
  );
  protected readonly score = computed(() =>
    this.figure(
      this.courseProgresses().map((one) => one.score),
      undefined,
    ),
  );
  protected readonly minutesSpent = computed(() =>
    this.figure(
      this.courseProgresses().map((one) => one.minutesSpent),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
