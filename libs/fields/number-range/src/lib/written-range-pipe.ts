import { Pipe, PipeTransform, inject } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { NumberRange } from './number-range';

/** "2–5 people", "from 2 people" or "up to 5 people". When it has to be short "2–5 people" and "2+ people", or "2–5" and "2+" without the unit. */
@Pipe({ name: 'writtenRange', pure: false })
export class WrittenRangePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: NumberRange | undefined,
    { unit = '' }: Pick<AttributeDefinition, 'unit'>,
    length?: 'short' | 'bare',
  ): string {
    if (value === undefined) return '';

    const [from, to] = [value.from, value.to].map((number) =>
      number === undefined ? undefined : this.texts.number(number),
    );
    const wide = `${from ?? 0}–${to}`;
    if (length) {
      const range = to === undefined ? `${from}+` : wide;
      return length === 'bare' ? range : this.withUnit(range, unit);
    }
    if (from !== undefined && to !== undefined)
      return this.withUnit(wide, unit);
    // Other languages bend this word: "ab 18 Jahren".
    if (unit === 'years') {
      return from === undefined
        ? this.texts.text('up to {to} years', { to: to ?? '' })
        : this.texts.text('from {from} years', { from });
    }
    return from === undefined
      ? this.texts.text('up to {to}', { to: this.withUnit(to ?? '', unit) })
      : this.texts.text('from {from}', { from: this.withUnit(from, unit) });
  }

  private withUnit(text: string, unit: string): string {
    return unit ? `${text}\u00a0${this.texts.text(unit)}` : text;
  }
}
