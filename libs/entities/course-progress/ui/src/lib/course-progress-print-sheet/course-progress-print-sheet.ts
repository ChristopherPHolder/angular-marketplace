import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressLabel } from '../course-progress-label/course-progress-label';
import { CourseProgressTitlePipe } from '../course-progress-title-pipe';

/** One progress in a course on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-course-progress-print-sheet',
  imports: [
    CourseProgressLabel,
    CourseProgressTitlePipe,
    DatePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './course-progress-print-sheet.html',
  styleUrl: './course-progress-print-sheet.scss',
})
export class CourseProgressPrintSheet {
  readonly courseProgress = input.required<CourseProgress>();

  protected print(): void {
    globalThis.print?.();
  }
}
