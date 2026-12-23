import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Course } from '@marketplace/entities/course/model';

import { CourseTitlePipe } from '../course-title-pipe';

/** What happened to one course and what is still ahead, from its dates. */
@Component({
  selector: 'entity-course-activity',
  imports: [CourseTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './course-activity.html',
  styleUrl: './course-activity.scss',
})
export class CourseActivity {
  readonly course = input.required<Course>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Published', at: this.course().publishedAt }]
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
