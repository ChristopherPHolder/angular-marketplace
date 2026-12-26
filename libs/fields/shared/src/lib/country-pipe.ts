import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { nameOfCountry } from './countries';

/** "Austria" for `AT`, in the language of the market. */
@Pipe({ name: 'country', pure: false })
export class CountryPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined): string {
    if (value === undefined) return '';
    return nameOfCountry(value, this.texts.language());
  }
}
