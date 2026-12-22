import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { writeLength } from './audio';

/** "3:05" for 185 seconds, as players show it. */
@Pipe({ name: 'length', pure: false })
export class LengthPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined): string {
    if (value === undefined) return '';
    return writeLength(value);
  }
}
