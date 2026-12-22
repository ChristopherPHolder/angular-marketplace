import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RecurringPrice, readRecurringPrice } from '../recurring-price';
import { RecurringPricePipe } from '../recurring-price-pipe';

/** Next to other listings, all by the month: €30 a week is more than €100 a month. */
@Component({
  selector: 'field-recurring-price-comparison-cell',
  imports: [RecurringPricePipe],
  template: ` {{ value() | recurringPrice: 'month' }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class RecurringPriceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RecurringPrice | undefined, unknown>(undefined, {
    transform: readRecurringPrice,
  });
}
