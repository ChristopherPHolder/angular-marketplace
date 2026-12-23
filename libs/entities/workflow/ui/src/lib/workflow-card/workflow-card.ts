import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Workflow } from '@marketplace/entities/workflow/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowHighlight } from '../workflow-highlight/workflow-highlight';
import { WorkflowLabel } from '../workflow-label/workflow-label';
import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** Workflow for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-workflow-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    WorkflowHighlight,
    WorkflowLabel,
    WorkflowTitlePipe,
  ],
  templateUrl: './workflow-card.html',
  styleUrl: './workflow-card.scss',
})
export class WorkflowCard {
  readonly workflow = input.required<Workflow>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
