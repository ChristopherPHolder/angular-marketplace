import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import {
  CourseProgress,
  courseProgressPercent,
} from '@marketplace/entities/course-progress/model';

/** What people look for in a progress in a course. Every larger view has it in it. */
@Component({
  selector: 'entity-course-progress-highlight',
  imports: [NumberPipe, Progress, TextPipe],
  templateUrl: './course-progress-highlight.html',
  styleUrl: './course-progress-highlight.scss',
})
export class CourseProgressHighlight {
  readonly courseProgress = input.required<CourseProgress>();

  protected readonly percent = computed(() =>
    courseProgressPercent(this.courseProgress()),
  );
}
