import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COURSE_STATUSES,
  Course,
  courseOption,
} from '@marketplace/entities/course/model';

/** Where it stands, in a word and a color: being written, published, archived. */
@Component({
  selector: 'entity-course-label',
  imports: [Badge, TextPipe],
  templateUrl: './course-label.html',
  styleUrl: './course-label.scss',
})
export class CourseLabel {
  readonly course = input.required<Course>();

  protected readonly status = computed(() =>
    courseOption(COURSE_STATUSES, this.course().status),
  );
}
