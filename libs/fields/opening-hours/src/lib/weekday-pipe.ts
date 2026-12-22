import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { nameOfWeekday } from './opening-hours';

/** "Monday" for 1. */
@Pipe({ name: 'weekday', pure: false })
export class WeekdayPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, length?: 'long' | 'short'): string {
    if (value === undefined) return '';
    return nameOfWeekday(value, this.texts.language(), length);
  }
}
