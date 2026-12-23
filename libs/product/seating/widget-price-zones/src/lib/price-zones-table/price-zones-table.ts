import { Component, computed, input } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PriceZonesOptions, PriceZonesPlan } from '../price-zones-options';

/** What is in which one, ticked off in a table. */
@Component({
  selector: 'product-price-zones-table',
  imports: [
    AmountPipe,
    Button,
    Icon,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './price-zones-table.html',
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
export class PriceZonesTable {
  readonly options = input.required<PriceZonesOptions>();
  readonly plans = input.required<readonly PriceZonesPlan[]>();

  protected partsOf({ includes }: PriceZonesPlan): readonly string[] {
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
