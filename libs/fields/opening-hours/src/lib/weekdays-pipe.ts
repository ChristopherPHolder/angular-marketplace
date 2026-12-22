import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { nameOfWeekday, stretchesOf, weekdaysOf } from './opening-hours';

/** The days on which there is something: "Mon–Fri, Sun". */
@Pipe({ name: 'weekdays', pure: false })
export class WeekdaysPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: readonly { readonly weekday: number }[] | undefined,
  ): string {
    if (value === undefined) return '';

    const name = (day: number) =>
      nameOfWeekday(day, this.texts.language(), 'short');
    return stretchesOf(weekdaysOf(value))
      .map(([from, to]) => {
        if (from === to) return name(from);
        return `${name(from)}${to - from > 1 ? '–' : ', '}${name(to)}`;
      })
      .join(', ');
  }
}
