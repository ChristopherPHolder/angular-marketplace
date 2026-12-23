import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Course } from '@marketplace/entities/course/model';

import { CourseDetailPanel } from '../course-detail-panel/course-detail-panel';
import { CoursePrintSheet } from '../course-print-sheet/course-print-sheet';
import { CourseQuickEdit } from '../course-quick-edit/course-quick-edit';
import { CourseActivity } from '../course-activity/course-activity';
import { CourseFlow } from '../course-flow/course-flow';

/** More ways to look at one course. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-course-inspector',
  imports: [
    CourseActivity,
    CourseDetailPanel,
    CourseFlow,
    CoursePrintSheet,
    CourseQuickEdit,
    TextPipe,
  ],
  templateUrl: './course-inspector.html',
  styleUrl: './course-inspector.scss',
})
export class CourseInspector {
  readonly course = input.required<Course>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Course>>();

  protected readonly way = signal('');
}
