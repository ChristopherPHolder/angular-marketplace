import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Course, courseMinutes } from '@marketplace/entities/course/model';

/** What people look for in a course. Every larger view has it in it. */
@Component({
  selector: 'entity-course-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './course-highlight.html',
  styleUrl: './course-highlight.scss',
})
export class CourseHighlight {
  readonly course = input.required<Course>();

  protected readonly minutes = computed(() => courseMinutes(this.course()));
}
