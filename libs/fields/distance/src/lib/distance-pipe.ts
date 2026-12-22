import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { convert, formatQuantity } from '@marketplace/toolkit/units';
import { Distance, complete } from './distance';

/** `{{ value() | distance }}`, and nothing without a value. */
@Pipe({ name: 'distance', pure: false })
export class DistancePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: Distance | undefined,
    usual: string | undefined,
    as?: 'compared',
  ): string {
    if (value === undefined) return '';

    const quantity = complete(value, usual);
    return formatQuantity(
      as === 'compared' ? convert(quantity, 'km') : quantity,
      this.texts.language(),
    );
  }
}
