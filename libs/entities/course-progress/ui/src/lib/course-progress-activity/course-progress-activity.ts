import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** What happened to one progress in a course and what is still ahead, from its dates. */
@Component({
  selector: 'entity-course-progress-activity',
  imports: [CourseProgressTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './course-progress-activity.html',
  styleUrl: './course-progress-activity.scss',
})
export class CourseProgressActivity {
  readonly courseProgress = input.required<CourseProgress>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Started', at: this.courseProgress().startedAt },
      { label: 'Last looked', at: this.courseProgress().seenAt },
    ]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
