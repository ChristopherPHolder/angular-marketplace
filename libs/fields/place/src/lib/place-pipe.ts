import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Place, nameOfCountry } from './place';

/** Such as "Graz, Styria, Austria". Only the name when it is told to be short. */
@Pipe({ name: 'place', pure: false })
export class PlacePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Place | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    if (length) return value.name;
    const country =
      value.country && nameOfCountry(value.country, this.texts.language());
    return [value.name, value.region, country].filter(Boolean).join(', ');
  }
}
