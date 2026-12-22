import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { flagOf } from './country';

/** The flag, which always needs the name next to it. */
@Pipe({ name: 'flag', pure: false })
export class FlagPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined): string {
    if (value === undefined) return '';
    return flagOf(value);
  }
}
