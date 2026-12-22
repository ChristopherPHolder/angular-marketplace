import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** `{{ value() | percentage }}`, and nothing without a value. */
@Pipe({ name: 'percentage', pure: false })
export class PercentagePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined): string {
    if (value === undefined) return '';

    return this.texts.number(value / 100, {
      style: 'percent',
      maximumFractionDigits: 1,
    });
  }
}
