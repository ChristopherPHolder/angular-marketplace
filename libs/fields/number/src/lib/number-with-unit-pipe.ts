import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** Such as "1,250 pages". The unit is a word the market wrote. */
@Pipe({ name: 'numberWithUnit', pure: false })
export class NumberWithUnitPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, unit?: string): string {
    if (value === undefined) return '';

    const number = this.texts.number(value, { maximumFractionDigits: 3 });
    return unit ? `${number}\u00a0${this.texts.text(unit)}` : number;
  }
}
