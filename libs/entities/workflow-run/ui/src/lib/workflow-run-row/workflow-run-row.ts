import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowRunLabel } from '../workflow-run-label/workflow-run-label';
import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-workflow-run-row',
  imports: [
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
    WorkflowRunLabel,
    WorkflowRunTitlePipe,
  ],
  templateUrl: './workflow-run-row.html',
  styleUrl: './workflow-run-row.scss',
})
export class WorkflowRunRow {
  readonly workflowRun = input.required<WorkflowRun>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
