import { Pipe, PipeTransform } from '@angular/core';
import { writeOnce } from './write-once';

/** `{{ seller.sales | number }}` or `{{ share | number: { style: 'percent' } }}` */
@Pipe({ name: 'number', pure: false })
export class NumberPipe implements PipeTransform {
  private readonly write = writeOnce(
    (texts, value: number, options?: Intl.NumberFormatOptions) =>
      texts.number(value, options),
  );

  transform(
    value: number | null | undefined,
    options?: Intl.NumberFormatOptions,
  ): string {
    return value === null || value === undefined
      ? ''
      : this.write(value, options);
  }
}
