import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { formatQuantity } from '@marketplace/toolkit/units';
import { Measurement, inOtherUnits } from './measurement';

/** For people who grew up with the other units: 1.2 kg is 2.65 lb. */
@Pipe({ name: 'inOtherUnits', pure: false })
export class InOtherUnitsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Measurement | undefined, usual?: string): string {
    if (value === undefined) return '';

    const other = inOtherUnits(value, usual);
    return other ? formatQuantity(other, this.texts.language()) : '';
  }
}
