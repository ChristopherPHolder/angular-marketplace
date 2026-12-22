import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** Such as "12 pieces". The unit is what is counted. */
@Pipe({ name: 'quantity', pure: false })
export class QuantityPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, unit?: string): string {
    if (value === undefined) return '';

    if (value === 0) return this.texts.text('None');
    const number = this.texts.number(value);
    return unit ? `${number}\u00a0${this.texts.text(unit)}` : number;
  }
}
