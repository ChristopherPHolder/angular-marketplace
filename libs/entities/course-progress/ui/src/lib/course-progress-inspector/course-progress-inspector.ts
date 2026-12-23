import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { CourseProgress } from '@marketplace/entities/course-progress/model';

import { CourseProgressDetailPanel } from '../course-progress-detail-panel/course-progress-detail-panel';
import { CourseProgressPrintSheet } from '../course-progress-print-sheet/course-progress-print-sheet';
import { CourseProgressQuickEdit } from '../course-progress-quick-edit/course-progress-quick-edit';
import { CourseProgressActivity } from '../course-progress-activity/course-progress-activity';
import { CourseProgressFlow } from '../course-progress-flow/course-progress-flow';

/** More ways to look at one progress in a course. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-course-progress-inspector',
  imports: [
    CourseProgressActivity,
    CourseProgressDetailPanel,
    CourseProgressFlow,
    CourseProgressPrintSheet,
    CourseProgressQuickEdit,
    TextPipe,
  ],
  templateUrl: './course-progress-inspector.html',
  styleUrl: './course-progress-inspector.scss',
})
export class CourseProgressInspector {
  readonly courseProgress = input.required<CourseProgress>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<CourseProgress>>();

  protected readonly way = signal('');
}
