import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { shorten } from '@marketplace/toolkit/text';

/** The start of a text, cut between words. */
@Pipe({ name: 'shortened', pure: false })
export class ShortenedPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined, length: number): string {
    if (value === undefined) return '';
    return shorten(this.texts.text(value), length);
  }
}
