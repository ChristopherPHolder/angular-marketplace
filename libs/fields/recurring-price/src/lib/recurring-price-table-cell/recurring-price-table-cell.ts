import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RecurringPrice, readRecurringPrice } from '../recurring-price';
import { RecurringPricePipe } from '../recurring-price-pipe';

/** Recurring price in a table, one line high. */
@Component({
  selector: 'field-recurring-price-table-cell',
  imports: [RecurringPricePipe],
  template: ` {{ value() | recurringPrice }} `,
  styles: `
    :host {
      display: block;
      text-align: end;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RecurringPriceTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RecurringPrice | undefined, unknown>(undefined, {
    transform: readRecurringPrice,
  });
}
