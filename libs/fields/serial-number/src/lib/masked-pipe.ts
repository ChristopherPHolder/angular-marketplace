import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { maskAllButLast } from '@marketplace/toolkit/text';

/** Only the end, so nobody can copy it for a fake: "•••• 1234". */
@Pipe({ name: 'masked', pure: false })
export class MaskedPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined): string {
    if (value === undefined) return '';
    return maskAllButLast(value);
  }
}
