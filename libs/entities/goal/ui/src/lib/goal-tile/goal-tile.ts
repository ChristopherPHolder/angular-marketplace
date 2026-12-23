import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Goal } from '@marketplace/entities/goal/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GoalTitlePipe } from '../goal-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-goal-tile',
  imports: [CardLink, GoalTitlePipe, Icon, MarketLink, NumberPipe],
  templateUrl: './goal-tile.html',
  styleUrl: './goal-tile.scss',
})
export class GoalTile {
  readonly goal = input.required<Goal>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
