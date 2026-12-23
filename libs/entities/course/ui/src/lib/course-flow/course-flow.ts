import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COURSE_STATUSES,
  Course,
  nextCourseStatuses,
} from '@marketplace/entities/course/model';

/** Every status one course can have, where it is now and what may come next. */
@Component({
  selector: 'entity-course-flow',
  imports: [TextPipe],
  templateUrl: './course-flow.html',
  styleUrl: './course-flow.scss',
})
export class CourseFlow {
  readonly course = input.required<Course>();

  protected readonly looking = linkedSignal(() => this.course().status);
  protected readonly steps = computed(() => {
    const next = nextCourseStatuses(this.course());
    return COURSE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.course().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCourseStatuses({
      ...this.course(),
      status: this.looking(),
    });
    return COURSE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
