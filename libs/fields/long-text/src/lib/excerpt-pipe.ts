import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { shorten } from '@marketplace/toolkit/text';

/** The start of it on one line, cut between words. */
@Pipe({ name: 'excerpt', pure: false })
export class ExcerptPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined, length: number): string {
    if (value === undefined) return '';
    return shorten(value.replace(/\s+/g, ' '), length);
  }
}
