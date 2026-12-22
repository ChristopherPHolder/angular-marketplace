import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowRunHighlight } from '../workflow-run-highlight/workflow-run-highlight';
import { WorkflowRunLabel } from '../workflow-run-label/workflow-run-label';
import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Run for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-workflow-run-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    WorkflowRunHighlight,
    WorkflowRunLabel,
    WorkflowRunTitlePipe,
  ],
  templateUrl: './workflow-run-card.html',
  styleUrl: './workflow-run-card.scss',
})
export class WorkflowRunCard {
  readonly workflowRun = input.required<WorkflowRun>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
