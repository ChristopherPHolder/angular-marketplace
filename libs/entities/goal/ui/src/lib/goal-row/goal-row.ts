import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalLabel } from '../goal-label/goal-label';
import { GoalTitlePipe } from '../goal-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-goal-row',
  imports: [
    CardLink,
    DatePipe,
    GoalLabel,
    GoalTitlePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './goal-row.html',
  styleUrl: './goal-row.scss',
})
export class GoalRow {
  readonly goal = input.required<Goal>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
