import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { OfferedPlan, partsOfPlan } from '../offered-plan';

/** What is in which one, ticked off in a table. */
@Component({
  selector: 'core-plan-table',
  imports: [
    AmountPipe,
    Button,
    Icon,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './plan-table.html',
  styles: `
    tbody th {
      font-weight: 400;
      text-align: start;
    }
    small {
      color: var(--color-text-muted);
      font-weight: 400;
    }
  `,
})
export class PlanTable {
  /** What it is about, for people who only hear it. */
  readonly label = input.required<string>();
  readonly plans = input.required<readonly OfferedPlan[]>();
  /** What the price is for, such as “a month”. */
  readonly per = input.required<string>();
  /** What the button says. */
  readonly action = input.required<string>();
  /** The place of the one that stands out, counted from zero. */
  readonly best = input(1);

  protected readonly partsOf = partsOfPlan;

  /** A larger offer usually says “All of …” instead of naming the same again. */
  protected readonly rows = computed(() => {
    const parts = this.plans().map((plan) => this.partsOf(plan));
    return [...new Set(parts.flat())].map((part) => ({
      part,
      has: parts.map((all) => all.includes(part)),
    }));
  });
}
