import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Job } from '@marketplace/entities/job/model';

import { JobDetailPanel } from '../job-detail-panel/job-detail-panel';
import { JobPrintSheet } from '../job-print-sheet/job-print-sheet';
import { JobQuickEdit } from '../job-quick-edit/job-quick-edit';
import { JobActivity } from '../job-activity/job-activity';
import { JobFlow } from '../job-flow/job-flow';

/** More ways to look at one job. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-job-inspector',
  imports: [
    JobActivity,
    JobDetailPanel,
    JobFlow,
    JobPrintSheet,
    JobQuickEdit,
    TextPipe,
  ],
  templateUrl: './job-inspector.html',
  styleUrl: './job-inspector.scss',
})
export class JobInspector {
  readonly job = input.required<Job>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Job>>();

  protected readonly way = signal('');
}
