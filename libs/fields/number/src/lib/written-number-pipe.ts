import { Pipe, PipeTransform, inject } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Texts } from '@marketplace/core/localization/util';
import { formatOf, readAs } from './number';

/** Such as "1,250 pages", "40%", "2019" or "None". The unit is a word the market wrote. */
@Pipe({ name: 'writtenNumber', pure: false })
export class WrittenNumberPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: number | undefined,
    { unit, settings }: Pick<AttributeDefinition, 'unit' | 'settings'>,
    as?: 'bare',
  ): string {
    if (value === undefined) return '';

    const format = formatOf(settings);
    const number = readAs(value, format);
    if (number === undefined) return '';
    if (format === 'year') return String(number);
    if (format === 'percent') {
      return this.texts.number(number / 100, {
        style: 'percent',
        maximumFractionDigits: 1,
      });
    }
    if (format === 'count' && !number) return this.texts.text('None');
    const text = this.texts.number(number, { maximumFractionDigits: 3 });
    return unit && as !== 'bare'
      ? `${text}\u00a0${this.texts.text(unit)}`
      : text;
  }
}
