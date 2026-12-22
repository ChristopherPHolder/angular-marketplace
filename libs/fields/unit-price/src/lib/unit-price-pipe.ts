import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { UnitPrice } from './unit-price';

/** Such as "€3.50 / kg". */
@Pipe({ name: 'unitPrice', pure: false })
export class UnitPricePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: UnitPrice | undefined): string {
    if (value === undefined) return '';

    return `${this.texts.money(value)}\u00a0/\u00a0${this.texts.text(value.per)}`;
  }
}
