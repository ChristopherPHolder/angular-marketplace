import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Material } from './material-mix';

/** "80% Cotton, 20% Polyester". Only the first one when it has to be short. */
@Pipe({ name: 'materials', pure: false })
export class MaterialsPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: readonly Material[] | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    const materials = length ? value.slice(0, 1) : value;
    return materials
      .map(({ name, share }) => {
        const percent = this.texts.number(share / 100, {
          style: 'percent',
          maximumFractionDigits: 1,
        });
        return `${percent} ${this.texts.text(name)}`;
      })
      .join(', ');
  }
}
