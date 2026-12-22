import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { LengthUnit } from '@marketplace/toolkit/units';
import { Dimensions, inUnit } from './dimensions';

/** "60 × 180 × 40 cm": width, height and depth. In another unit when it is told one. */
@Pipe({ name: 'dimensions', pure: false })
export class DimensionsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: Dimensions | undefined, as?: LengthUnit): string {
    if (value === undefined) return '';

    const { width, height, depth, unit } = as ? inUnit(value, as) : value;
    const sides = [width, height, ...(depth ? [depth] : [])].map((side) =>
      this.texts.number(side, { maximumFractionDigits: 1 }),
    );
    return `${sides.join(' × ')}\u00a0${unit}`;
  }
}
