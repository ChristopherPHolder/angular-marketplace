import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  WORKFLOW_KIND_OPTIONS,
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
  workflowOption,
} from '@marketplace/entities/workflow/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { WorkflowLabel } from '../workflow-label/workflow-label';
import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-workflow-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
    WorkflowLabel,
    WorkflowTitlePipe,
  ],
  templateUrl: './workflow-row.html',
  styleUrl: './workflow-row.scss',
})
export class WorkflowRow {
  readonly workflow = input.required<Workflow>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    workflowOption(WORKFLOW_KIND_OPTIONS, this.workflow().kind),
  );
  protected readonly teamOption = computed(() =>
    workflowOption(WORKFLOW_TEAM_OPTIONS, this.workflow().team),
  );
}
