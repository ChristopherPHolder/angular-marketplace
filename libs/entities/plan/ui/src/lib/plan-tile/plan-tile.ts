import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Plan } from '@marketplace/entities/plan/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PlanTitlePipe } from '../plan-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-plan-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, PlanTitlePipe],
  templateUrl: './plan-tile.html',
  styleUrl: './plan-tile.scss',
})
export class PlanTile {
  readonly plan = input.required<Plan>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
