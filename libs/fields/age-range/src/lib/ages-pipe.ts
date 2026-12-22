import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { AgeRange } from './age-range';

/** "3–12 years", "from 18 years" or "up to 3 years", or "3–12", "18+" and "0–3" when it has to be short. */
@Pipe({ name: 'ages', pure: false })
export class AgesPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: AgeRange | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    const { from = 0, to } = value;
    if (length) return to === undefined ? `${from}+` : `${from}–${to}`;
    if (to === undefined) return this.texts.text('from {from} years', { from });
    return from
      ? this.texts.text('{from}–{to} years', { from, to })
      : this.texts.text('up to {to} years', { to });
  }
}
