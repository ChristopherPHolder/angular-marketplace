import { Pipe, PipeTransform } from '@angular/core';
import { writeOnce } from './write-once';

type DateStyle = Intl.DateTimeFormatOptions['dateStyle'];

/** `{{ order.placedAt | date }}` or `{{ event.startsAt | date: 'full' }}` */
@Pipe({ name: 'date', pure: false })
export class DatePipe implements PipeTransform {
  private readonly write = writeOnce((texts, time: number, style: DateStyle) =>
    texts.date(new Date(time), style),
  );

  transform(date: Date | string | null | undefined, style?: DateStyle): string {
    return date ? this.write(new Date(date).getTime(), style) : '';
  }
}
