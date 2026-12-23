import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  COURSE_LEVEL_OPTIONS,
  Course,
} from '@marketplace/entities/course/model';

import { CourseTitlePipe } from '../course-title-pipe';

/** Everything about one course beside a list, in groups that fold. */
@Component({
  selector: 'entity-course-detail-panel',
  imports: [CourseTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './course-detail-panel.html',
  styleUrl: './course-detail-panel.scss',
})
export class CourseDetailPanel {
  readonly course = input.required<Course>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COURSE_LEVEL_OPTIONS = COURSE_LEVEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.course().id);
    this.copied.set(true);
  }
}
