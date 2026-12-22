import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** A moment as exact as somebody knew it: `2016`, `May 2016` or `May 2, 2016`. */
@Pipe({ name: 'when', pure: false })
export class WhenPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(moment: string): string {
    const [year, month, day] = moment.split('-');
    if (!month) return year;
    return new Intl.DateTimeFormat(this.texts.language(), {
      year: 'numeric',
      month: 'long',
      day: day ? 'numeric' : undefined,
      timeZone: 'UTC',
    }).format(new Date(moment));
  }
}
