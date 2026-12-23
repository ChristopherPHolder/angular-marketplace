import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COURSE_PROGRESS_STATUSES,
  CourseProgress,
  courseProgressOption,
} from '@marketplace/entities/course-progress/model';

/** Where it stands, in a word and a color: under way, finished, put aside. */
@Component({
  selector: 'entity-course-progress-label',
  imports: [Badge, TextPipe],
  templateUrl: './course-progress-label.html',
  styleUrl: './course-progress-label.scss',
})
export class CourseProgressLabel {
  readonly courseProgress = input.required<CourseProgress>();

  protected readonly status = computed(() =>
    courseProgressOption(
      COURSE_PROGRESS_STATUSES,
      this.courseProgress().status,
    ),
  );
}
