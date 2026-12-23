import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
  nextCourseProgressStatuses,
} from '@marketplace/entities/course-progress/model';

/** Every status one progress in a course can have, where it is now and what may come next. */
@Component({
  selector: 'entity-course-progress-flow',
  imports: [TextPipe],
  templateUrl: './course-progress-flow.html',
  styleUrl: './course-progress-flow.scss',
})
export class CourseProgressFlow {
  readonly courseProgress = input.required<CourseProgress>();

  protected readonly looking = linkedSignal(() => this.courseProgress().status);
  protected readonly steps = computed(() => {
    const next = nextCourseProgressStatuses(this.courseProgress());
    return COURSE_PROGRESS_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.courseProgress().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCourseProgressStatuses({
      ...this.courseProgress(),
      status: this.looking(),
    });
    return COURSE_PROGRESS_STATUSES.filter(({ value }) => next.includes(value));
  });
}
