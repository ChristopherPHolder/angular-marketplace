import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { formatQuantity, toReadable } from '@marketplace/toolkit/units';
import { Volume, complete } from './volume';

/** The same for people who grew up with the other units: 1.2 kg is 2.65 lb. */
@Pipe({ name: 'inOtherUnits', pure: false })
export class InOtherUnitsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Volume | undefined, usual: string | undefined): string {
    if (value === undefined) return '';

    const quantity = complete(value, usual);
    const isImperial = ['fl oz', 'gal'].includes(quantity.unit);
    return formatQuantity(
      toReadable(quantity, isImperial ? 'metric' : 'imperial'),
      this.texts.language(),
    );
  }
}
