import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COURSE_LEVEL_OPTIONS,
  Course,
} from '@marketplace/entities/course/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseTitlePipe } from '../course-title-pipe';

/** Courses in the order of published, month by month. */
@Component({
  selector: 'entity-course-timeline',
  imports: [
    CourseTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-timeline.html',
  styleUrl: './course-timeline.scss',
})
export class CourseTimeline {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.courses()
      .filter((one) => one.publishedAt)
      .sort((a, b) => (a.publishedAt ?? '').localeCompare(b.publishedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Course[]>();
    for (const one of dated) {
      const month = (one.publishedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COURSE_LEVEL_OPTIONS = COURSE_LEVEL_OPTIONS;
}
