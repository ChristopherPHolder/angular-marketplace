import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Price, comparable, isPeriod } from './price';

/** Such as "€12", "€20 – €40", "€3.50 / kg" or "€12 per month", and a word for what costs nothing. */
@Pipe({ name: 'price', pure: false })
export class PricePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: Price | undefined,
    isRange = false,
    as?: 'lowest' | 'compared',
  ): string {
    if (value === undefined) return '';

    const price = as === 'compared' ? comparable(value) : value;
    const { amount, currency, per } = price;
    const text =
      amount === 0 && !price.to
        ? this.texts.text('Free')
        : this.amountsOf(price, isRange, as === 'lowest');
    if (!per) return text;
    return isPeriod(per)
      ? `${text} ${this.texts.text(`per ${per}`)}`
      : `${text}\u00a0/\u00a0${this.texts.text(per)}`;
  }

  private amountsOf(
    { amount, to, currency }: Price,
    isRange: boolean,
    isShort: boolean,
  ): string {
    const price = this.texts.money({ amount, currency });
    if (to === undefined ? isRange : isShort && to !== amount) {
      return this.texts.text('from {price}', { price });
    }
    if (to === undefined || to === amount) return price;
    return new Intl.NumberFormat(this.texts.language(), {
      style: 'currency',
      currency,
      trailingZeroDisplay: 'stripIfInteger',
    }).formatRange(amount, to);
  }
}
