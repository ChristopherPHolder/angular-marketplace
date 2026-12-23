import { Component, computed, input } from '@angular/core';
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

/** All courses as one table for paper, with sums below. */
@Component({
  selector: 'entity-course-list-sheet',
  imports: [CourseTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './course-list-sheet.html',
  styleUrl: './course-list-sheet.scss',
})
export class CourseListSheet {
  readonly courses = input.required<readonly Course[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.courses();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      learners: all.reduce((total, one) => total + (one.learners ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.courses().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly COURSE_LEVEL_OPTIONS = COURSE_LEVEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
