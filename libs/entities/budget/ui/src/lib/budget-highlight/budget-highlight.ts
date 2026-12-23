import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import {
  Budget,
  budgetLeft,
  budgetUsed,
} from '@marketplace/entities/budget/model';

/** What people look for in a budget. Every larger view has it in it. */
@Component({
  selector: 'entity-budget-highlight',
  imports: [Meter, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './budget-highlight.html',
  styleUrl: './budget-highlight.scss',
})
export class BudgetHighlight {
  readonly budget = input.required<Budget>();

  protected readonly used = computed(() => budgetUsed(this.budget()));
  protected readonly left = computed(() => budgetLeft(this.budget()));
}
