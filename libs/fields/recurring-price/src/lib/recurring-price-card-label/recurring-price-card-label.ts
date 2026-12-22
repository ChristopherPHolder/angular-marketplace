import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RecurringPrice, readRecurringPrice } from '../recurring-price';
import { RecurringPricePipe } from '../recurring-price-pipe';

/** Recurring price on a card, where there is room for a few letters. */
@Component({
  selector: 'field-recurring-price-card-label',
  imports: [RecurringPricePipe],
  template: ` {{ value() | recurringPrice }} `,
})
export class RecurringPriceCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RecurringPrice | undefined, unknown>(undefined, {
    transform: readRecurringPrice,
  });
}
