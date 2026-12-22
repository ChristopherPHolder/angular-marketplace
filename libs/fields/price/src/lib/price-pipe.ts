import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Price } from './price';

/** Like `money`, with a word for what costs nothing. */
@Pipe({ name: 'price', pure: false })
export class PricePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Price | undefined): string {
    if (value === undefined) return '';

    return value.amount === 0
      ? this.texts.text('Free')
      : this.texts.money(value);
  }
}
