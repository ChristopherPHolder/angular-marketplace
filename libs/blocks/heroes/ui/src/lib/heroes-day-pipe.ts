import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** Only a part of a day or time, in the language of the market: `{{ event.startsAt | heroesDay: { month: 'short' } }}` */
@Pipe({
  name: 'heroesDay',
  pure: false,
})
export class HeroesDayPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    date: string | null | undefined,
    parts: Intl.DateTimeFormatOptions,
  ): string {
    if (!date) return '';
    // The server and the browser must write the same day.
    return new Intl.DateTimeFormat(this.texts.language(), {
      ...parts,
      timeZone: 'UTC',
    }).format(new Date(date));
  }
}
