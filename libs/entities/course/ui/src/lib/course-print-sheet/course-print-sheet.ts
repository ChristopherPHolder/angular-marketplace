import { Component, input } from '@angular/core';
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

import { CourseLabel } from '../course-label/course-label';
import { CourseTitlePipe } from '../course-title-pipe';

/** One course on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-course-print-sheet',
  imports: [
    CourseLabel,
    CourseTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-print-sheet.html',
  styleUrl: './course-print-sheet.scss',
})
export class CoursePrintSheet {
  readonly course = input.required<Course>();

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
