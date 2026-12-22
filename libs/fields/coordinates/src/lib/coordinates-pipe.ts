import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Coordinates } from '@marketplace/toolkit/geometry';

/** "48.2082° N, 16.3738° E". Four decimals are about ten meters. */
@Pipe({ name: 'coordinates', pure: false })
export class CoordinatesPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Coordinates | undefined): string {
    if (value === undefined) return '';

    const { latitude, longitude } = value;
    const write = (angle: number, positive: string, negative: string) => {
      const degrees = this.texts.number(Math.abs(angle), {
        maximumFractionDigits: 4,
      });
      return `${degrees}°\u00a0${angle < 0 ? negative : positive}`;
    };
    return `${write(latitude, 'N', 'S')}, ${write(longitude, 'E', 'W')}`;
  }
}
