import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** In both units that have to be there: "1,046 kJ / 250 kcal". */
@Pipe({ name: 'energy', pure: false })
export class EnergyPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: number | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    const calories = `${this.texts.number(value, { maximumFractionDigits: 0 })}\u00a0kcal`;
    if (length) return calories;
    const joules = this.texts.number(value * 4.184, {
      maximumFractionDigits: 0,
    });
    return `${joules}\u00a0kJ / ${calories}`;
  }
}
