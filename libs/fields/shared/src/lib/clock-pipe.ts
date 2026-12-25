import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** "2:30 PM" for `14:30`, or what people write in the language of the market. */
@Pipe({ name: 'clock', pure: false })
export class ClockPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined): string {
    if (value === undefined) return '';

    return new Intl.DateTimeFormat(this.texts.language(), {
      timeStyle: 'short',
      timeZone: 'UTC',
    }).format(new Date(`1970-01-01T${value}Z`));
  }
}
