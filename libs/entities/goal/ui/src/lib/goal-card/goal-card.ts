import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalHighlight } from '../goal-highlight/goal-highlight';
import { GoalLabel } from '../goal-label/goal-label';
import { GoalTitlePipe } from '../goal-title-pipe';

/** Goal for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-goal-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    GoalHighlight,
    GoalLabel,
    GoalTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './goal-card.html',
  styleUrl: './goal-card.scss',
})
export class GoalCard {
  readonly goal = input.required<Goal>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
