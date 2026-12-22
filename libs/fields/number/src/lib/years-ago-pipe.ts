import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** How far a year is from this one: "7 years ago", "last year" or "next year". */
@Pipe({ name: 'yearsAgo', pure: false })
export class YearsAgoPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined): string {
    if (value === undefined) return '';

    return new Intl.RelativeTimeFormat(this.texts.language(), {
      numeric: 'auto',
    }).format(value - new Date().getUTCFullYear(), 'year');
  }
}
