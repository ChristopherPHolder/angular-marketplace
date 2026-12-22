import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { formatQuantity, toReadable } from '@marketplace/toolkit/units';
import { Measurement, knownUnit } from './measurement';

/** The same in the other system: 82 m² is 883 ft². Nothing for units of a market of its own. */
@Pipe({ name: 'inOtherUnits', pure: false })
export class InOtherUnitsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Measurement | undefined, usual?: string): string {
    if (value === undefined) return '';

    const unit = knownUnit(value.unit ?? usual ?? '');
    if (!unit) return '';
    const isImperial = ['in', 'ft', 'ft2', 'ac'].includes(unit);
    return formatQuantity(
      toReadable(
        { value: value.value, unit },
        isImperial ? 'metric' : 'imperial',
      ),
      this.texts.language(),
    );
  }
}
