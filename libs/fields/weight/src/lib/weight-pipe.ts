import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { convert, formatQuantity } from '@marketplace/toolkit/units';
import { Weight, complete } from './weight';

/** `{{ value() | weight }}`, and nothing without a value. */
@Pipe({ name: 'weight', pure: false })
export class WeightPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: Weight | undefined,
    usual: string | undefined,
    as?: 'compared',
  ): string {
    if (value === undefined) return '';

    const quantity = complete(value, usual);
    return formatQuantity(
      as === 'compared' ? convert(quantity, 'kg') : quantity,
      this.texts.language(),
    );
  }
}
