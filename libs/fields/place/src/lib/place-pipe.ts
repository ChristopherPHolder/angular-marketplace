import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { nameOfCountry } from '@marketplace/fields/shared';
import { Place, pointIn } from './place';

/** Such as "Graz, Styria, Austria". Only the name when it is told to be short, and "48.2082° N, 16.3738° E" for a spot without one. */
@Pipe({ name: 'place', pure: false })
export class PlacePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Place | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    const point = pointIn(value);
    if (!value.name) return point ? this.degrees(point) : '';
    if (length) return value.name;
    const country =
      value.country && nameOfCountry(value.country, this.texts.language());
    return [value.name, value.region, country].filter(Boolean).join(', ');
  }

  /** Four decimals are about ten meters. */
  private degrees({ latitude, longitude }: Coordinates): string {
    const write = (angle: number, positive: string, negative: string) => {
      const degrees = this.texts.number(Math.abs(angle), {
        maximumFractionDigits: 4,
      });
      return `${degrees}°\u00a0${angle < 0 ? negative : positive}`;
    };
    return `${write(latitude, 'N', 'S')}, ${write(longitude, 'E', 'W')}`;
  }
}
