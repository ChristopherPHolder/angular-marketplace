import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Course, courseMinutes } from '@marketplace/entities/course/model';

/** What people look for in a course. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-course-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-highlight.html',
})
export class CourseHighlight {
  readonly course = input.required<Course>();

  protected readonly minutes = computed(() => courseMinutes(this.course()));
}
