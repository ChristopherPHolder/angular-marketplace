import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** `{{ fee() | amount: 'money' }}` in the market's currency, `{{ 3 | amount: 'months' }}` or `{{ 80 | amount: '%' }}` */
@Pipe({ name: 'amount', pure: false })
export class AmountPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | null | undefined, unit?: string): string {
    return value === null || value === undefined
      ? ''
      : this.texts.amount(value, unit);
  }
}
