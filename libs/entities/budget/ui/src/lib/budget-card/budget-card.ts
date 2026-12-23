import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Budget } from '@marketplace/entities/budget/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BudgetHighlight } from '../budget-highlight/budget-highlight';
import { BudgetLabel } from '../budget-label/budget-label';
import { BudgetTitlePipe } from '../budget-title-pipe';

/** Budget for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-budget-card',
  imports: [
    BudgetHighlight,
    BudgetLabel,
    BudgetTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './budget-card.html',
  styleUrl: './budget-card.scss',
})
export class BudgetCard {
  readonly budget = input.required<Budget>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
