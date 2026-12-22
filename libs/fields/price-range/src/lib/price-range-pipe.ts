import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { PriceRange } from './price-range';

/** Such as "€20 – €40", or "from €20" when nobody knows the highest price. */
@Pipe({ name: 'priceRange', pure: false })
export class PriceRangePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: PriceRange | undefined): string {
    if (value === undefined) return '';

    const { amount, to, currency } = value;
    const price = this.texts.money({ amount, currency });
    if (to === undefined) return this.texts.text('from {price}', { price });
    if (to === amount) return price;
    return new Intl.NumberFormat(this.texts.language(), {
      style: 'currency',
      currency,
      trailingZeroDisplay: 'stripIfInteger',
    }).formatRange(amount, to);
  }
}
