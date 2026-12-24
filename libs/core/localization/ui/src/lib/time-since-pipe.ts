import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { relativeTime } from '@marketplace/toolkit/dates';

/** How long ago something began: `{{ seller.joinedAt | timeSince }}` is "3 weeks". Never less than a day. */
@Pipe({ name: 'timeSince', pure: false })
export class TimeSincePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(moment: Date | string | null | undefined): string {
    if (!moment) return '';
    const { value, unit } = relativeTime(new Date(moment), new Date());
    const isShort = ['second', 'minute', 'hour'].includes(unit);
    return this.texts.number(isShort ? 1 : Math.abs(value), {
      style: 'unit',
      unit: isShort ? 'day' : unit,
      unitDisplay: 'long',
    });
  }
}
