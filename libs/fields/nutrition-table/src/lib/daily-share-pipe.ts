import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { DAILY_NEED, Nutrient } from './nutrition-table';

/** How much of what an adult needs in a day it is: "13%". */
@Pipe({ name: 'dailyShare', pure: false })
export class DailySharePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, of: Nutrient | 'energy'): string {
    if (value === undefined) return '';

    const need = DAILY_NEED[of];
    return need
      ? this.texts.number(value / need, {
          style: 'percent',
          maximumFractionDigits: 0,
        })
      : '';
  }
}
