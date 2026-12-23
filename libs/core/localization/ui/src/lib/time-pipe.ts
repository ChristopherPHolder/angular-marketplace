import { Pipe, PipeTransform } from '@angular/core';
import { writeOnce } from './write-once';

const CLOCK: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};
const STYLES = {
  clock: CLOCK,
  'with-day': { weekday: 'short', day: 'numeric', month: 'short', ...CLOCK },
} as const;

/** `{{ event.doorsAt | time }}` or `{{ event.startsAt | time: 'with-day' }}` */
@Pipe({ name: 'time', pure: false })
export class TimePipe implements PipeTransform {
  private readonly write = writeOnce(
    (texts, time: number, style: keyof typeof STYLES) =>
      texts.day(new Date(time), STYLES[style]),
  );

  transform(
    date: Date | string | null | undefined,
    style: keyof typeof STYLES = 'clock',
  ): string {
    return date ? this.write(new Date(date).getTime(), style) : '';
  }
}
