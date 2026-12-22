import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { groupPhone } from './phone-number';

/** In groups people can read out: "+43 660 123 4567". */
@Pipe({ name: 'phone', pure: false })
export class PhonePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined): string {
    if (value === undefined) return '';
    return groupPhone(value);
  }
}
