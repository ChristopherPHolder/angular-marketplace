import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** `{{ value() | grams }}`, and nothing without a value. */
@Pipe({ name: 'grams', pure: false })
export class GramsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined): string {
    if (value === undefined) return '';

    const grams = this.texts.number(value, { maximumFractionDigits: 2 });
    return `${grams}\u00a0g`;
  }
}
