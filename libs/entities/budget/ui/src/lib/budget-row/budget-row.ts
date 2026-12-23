import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BUDGET_PERIOD_OPTIONS,
  Budget,
  budgetOption,
} from '@marketplace/entities/budget/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BudgetLabel } from '../budget-label/budget-label';
import { BudgetTitlePipe } from '../budget-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-budget-row',
  imports: [
    Badge,
    BudgetLabel,
    BudgetTitlePipe,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './budget-row.html',
  styleUrl: './budget-row.scss',
})
export class BudgetRow {
  readonly budget = input.required<Budget>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly periodOption = computed(() =>
    budgetOption(BUDGET_PERIOD_OPTIONS, this.budget().period),
  );
}
