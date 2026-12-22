import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** The number alone, or in words when it is told how many stars there can be. */
@Pipe({ name: 'stars', pure: false })
export class StarsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, max?: number): string {
    if (value === undefined) return '';

    const stars = this.texts.number(value, { maximumFractionDigits: 1 });
    return max
      ? this.texts.text('{stars} out of {max} stars', { stars, max })
      : stars;
  }
}
