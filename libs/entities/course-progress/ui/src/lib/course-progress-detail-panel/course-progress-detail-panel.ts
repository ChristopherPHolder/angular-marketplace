import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** Everything about one progress in a course beside a list, in groups that fold. */
@Component({
  selector: 'entity-course-progress-detail-panel',
  imports: [CourseProgressTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './course-progress-detail-panel.html',
  styleUrl: './course-progress-detail-panel.scss',
})
export class CourseProgressDetailPanel {
  readonly courseProgress = input.required<CourseProgress>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.courseProgress().id);
    this.copied.set(true);
  }
}
