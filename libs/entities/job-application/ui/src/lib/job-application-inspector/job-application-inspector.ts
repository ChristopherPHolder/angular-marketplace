import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { JobApplication } from '@marketplace/entities/job-application/model';

import { JobApplicationDetailPanel } from '../job-application-detail-panel/job-application-detail-panel';
import { JobApplicationPrintSheet } from '../job-application-print-sheet/job-application-print-sheet';
import { JobApplicationQuickEdit } from '../job-application-quick-edit/job-application-quick-edit';
import { JobApplicationActivity } from '../job-application-activity/job-application-activity';
import { JobApplicationFlow } from '../job-application-flow/job-application-flow';

/** More ways to look at one applicant. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-job-application-inspector',
  imports: [
    JobApplicationActivity,
    JobApplicationDetailPanel,
    JobApplicationFlow,
    JobApplicationPrintSheet,
    JobApplicationQuickEdit,
    TextPipe,
  ],
  templateUrl: './job-application-inspector.html',
  styleUrl: './job-application-inspector.scss',
})
export class JobApplicationInspector {
  readonly jobApplication = input.required<JobApplication>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<JobApplication>>();

  protected readonly way = signal('');
}
