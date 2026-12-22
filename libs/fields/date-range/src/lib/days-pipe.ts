import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { DayRange } from '@marketplace/toolkit/dates';

/** Says a month or a year only once: "March 9 – 12, 2026". */
@Pipe({ name: 'days', pure: false })
export class DaysPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: DayRange | undefined,
    style: 'long' | 'medium' = 'medium',
  ): string {
    if (value === undefined) return '';

    return new Intl.DateTimeFormat(this.texts.language(), {
      dateStyle: style,
      timeZone: 'UTC',
    }).formatRange(new Date(value.from), new Date(value.to));
  }
}
