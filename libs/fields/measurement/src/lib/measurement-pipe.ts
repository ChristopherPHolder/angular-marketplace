import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { convert, formatQuantity } from '@marketplace/toolkit/units';
import { Measurement, knownUnit, toCompare } from './measurement';

/** `{{ value() | measurement }}`, and nothing without a value. */
@Pipe({ name: 'measurement', pure: false })
export class MeasurementPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: Measurement | undefined,
    usual?: string,
    as?: 'compared',
  ): string {
    if (value === undefined) return '';

    const { value: size, unit = usual ?? '' } =
      as === 'compared' ? toCompare(value, usual) : value;
    const known = knownUnit(unit);
    if (known) {
      const quantity = { value: size, unit: known };
      // Bottles say 750 ml, people say 0.75 l. Uses what is on the bottle.
      const isSmall = known === 'l' && size > 0 && size < 1;
      return formatQuantity(
        isSmall && as !== 'compared' ? convert(quantity, 'ml') : quantity,
        this.texts.language(),
      );
    }
    const number = this.texts.number(size, { maximumFractionDigits: 2 });
    return unit ? `${number}\u00a0${this.texts.text(unit)}` : number;
  }
}
