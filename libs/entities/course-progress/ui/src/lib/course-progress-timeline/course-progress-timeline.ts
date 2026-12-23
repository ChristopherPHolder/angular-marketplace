import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Progress in courses in the order of started, month by month. */
@Component({
  selector: 'entity-course-progress-timeline',
  imports: [
    CourseProgressTitlePipe,
    DatePipe,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-progress-timeline.html',
  styleUrl: './course-progress-timeline.scss',
})
export class CourseProgressTimeline {
  readonly courseProgresses = input.required<readonly CourseProgress[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.courseProgresses()
      .filter((one) => one.startedAt)
      .sort((a, b) => (a.startedAt ?? '').localeCompare(b.startedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, CourseProgress[]>();
    for (const one of dated) {
      const month = (one.startedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
}
