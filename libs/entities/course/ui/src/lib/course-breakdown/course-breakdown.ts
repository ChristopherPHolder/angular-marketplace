import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COURSE_LEVEL_OPTIONS,
  COURSE_STATUSES,
  Course,
} from '@marketplace/entities/course/model';

/** How many courses there are of each kind and what they add up to. */
@Component({
  selector: 'entity-course-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './course-breakdown.html',
  styleUrl: './course-breakdown.scss',
})
export class CourseBreakdown {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'level'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? COURSE_STATUSES : COURSE_LEVEL_OPTIONS;
    const all = this.courses();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.courses().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
