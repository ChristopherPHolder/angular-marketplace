import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { formatQuantity } from '@marketplace/toolkit/units';
import { Measurement, knownUnit } from './measurement';

/** `{{ value() | measurement }}`, and nothing without a value. */
@Pipe({ name: 'measurement', pure: false })
export class MeasurementPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Measurement | undefined, usual?: string): string {
    if (value === undefined) return '';

    const unit = value.unit ?? usual ?? '';
    const known = knownUnit(unit);
    if (known) {
      return formatQuantity(
        { value: value.value, unit: known },
        this.texts.language(),
      );
    }
    const number = this.texts.number(value.value, { maximumFractionDigits: 2 });
    return unit ? `${number}\u00a0${this.texts.text(unit)}` : number;
  }
}
