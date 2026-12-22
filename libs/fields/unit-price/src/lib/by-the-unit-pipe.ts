import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { UnitPrice, comparable } from './unit-price';

/** The price of a kilogram or a liter, whatever amount the listing has a price for. */
@Pipe({ name: 'byTheUnit', pure: false })
export class ByTheUnitPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: UnitPrice | undefined, mode?: 'only-if-different'): string {
    if (value === undefined) return '';

    const { amount, currency, per } = comparable(value);
    if (mode && per === value.per) return '';
    return `${this.texts.money({ amount, currency })}\u00a0/\u00a0${this.texts.text(per)}`;
  }
}
