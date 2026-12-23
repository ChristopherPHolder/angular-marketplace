import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Plan } from '@marketplace/entities/plan/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PlanHighlight } from '../plan-highlight/plan-highlight';
import { PlanLabel } from '../plan-label/plan-label';
import { PlanTitlePipe } from '../plan-title-pipe';

/** Plan for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-plan-card',
  imports: [
    Card,
    CardLink,
    Icon,
    MarketLink,
    PlanHighlight,
    PlanLabel,
    PlanTitlePipe,
  ],
  templateUrl: './plan-card.html',
  styleUrl: './plan-card.scss',
})
export class PlanCard {
  readonly plan = input.required<Plan>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
