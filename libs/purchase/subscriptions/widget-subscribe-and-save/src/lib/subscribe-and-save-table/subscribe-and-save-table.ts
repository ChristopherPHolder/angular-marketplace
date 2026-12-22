import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SubscribeAndSaveOptions } from '../subscribe-and-save-options';
import { SubscribeAndSavePlan } from '../subscribe-and-save-plan';

/** What is in which one, ticked off in a table. */
@Component({
  selector: 'purchase-subscribe-and-save-table',
  imports: [
    AmountPipe,
    Button,
    Icon,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './subscribe-and-save-table.html',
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
export class SubscribeAndSaveTable {
  readonly options = input.required<SubscribeAndSaveOptions>();
  readonly plans = input.required<readonly SubscribeAndSavePlan[]>();

  protected partsOf({ includes }: SubscribeAndSavePlan): readonly string[] {
    return includes.split(';').map((one) => one.trim());
  }

  /** A larger offer usually says “All of …” instead of naming the same again. */
  protected readonly rows = computed(() => {
    const parts = this.plans().map((plan) => this.partsOf(plan));
    return [...new Set(parts.flat())].map((part) => ({
      part,
      has: parts.map((all) => all.includes(part)),
    }));
  });
}
