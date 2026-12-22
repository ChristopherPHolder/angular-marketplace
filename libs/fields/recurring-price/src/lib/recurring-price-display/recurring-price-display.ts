import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  RecurringPrice,
  priceEvery,
  readRecurringPrice,
} from '../recurring-price';
import { RecurringPricePipe } from '../recurring-price-pipe';

/** Recurring price on the page of a listing. */
@Component({
  selector: 'field-recurring-price-display',
  imports: [MoneyPipe, RecurringPricePipe, TextPipe],
  template: `
    {{ value() | recurringPrice }}
    @if (yearly(); as price) {
      <span class="yearly">{{
        'That is {price} a year' | text: { price: price | money }
      }}</span>
    }
  `,
  styles: `
    .yearly {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class RecurringPriceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RecurringPrice | undefined, unknown>(undefined, {
    transform: readRecurringPrice,
  });

  protected readonly yearly = computed(() => {
    const price = this.value();
    return price && price.every !== 'year'
      ? priceEvery(price, 'year')
      : undefined;
  });
}
