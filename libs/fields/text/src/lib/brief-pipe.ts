import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { maskAllButLast, shorten } from '@marketplace/toolkit/text';
import { formatOf, readAs } from './text';

/** As much of a text as there is room for, cut between words. Of a code only the end: "•••• 1234". */
@Pipe({ name: 'brief', pure: false })
export class BriefPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: string | undefined,
    settings: unknown,
    room: 'card' | 'table' | 'column',
  ): string {
    if (value === undefined) return '';

    const format = formatOf(settings);
    const text = readAs(value, format);
    if (!text) return '';
    if (format === 'code') return maskAllButLast(text);
    const length = ROOM[room][format];
    return format === 'long'
      ? shorten(text.replace(/\s+/g, ' '), length)
      : shorten(this.texts.text(text), length);
  }
}

/** How many letters there is room for. */
const ROOM = {
  card: { line: 28, long: 60 },
  table: { line: 40, long: 50 },
  column: { line: 120, long: 200 },
};
