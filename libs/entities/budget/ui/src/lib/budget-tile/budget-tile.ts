import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Budget } from '@marketplace/entities/budget/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BudgetTitlePipe } from '../budget-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-budget-tile',
  imports: [BudgetTitlePipe, CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './budget-tile.html',
  styleUrl: './budget-tile.scss',
})
export class BudgetTile {
  readonly budget = input.required<Budget>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
