import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Period, RecurringPrice, priceEvery } from './recurring-price';

/** Such as "€12 per month", also for a price by the week when told to. */
@Pipe({ name: 'recurringPrice', pure: false })
export class RecurringPricePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: RecurringPrice | undefined,
    every: Period = value?.every ?? 'month',
  ): string {
    if (value === undefined) return '';

    const price = this.texts.money(priceEvery(value, every));
    return `${price} ${this.texts.text(`per ${every}`)}`;
  }
}
