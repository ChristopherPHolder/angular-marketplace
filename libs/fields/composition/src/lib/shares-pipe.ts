import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { Share } from './composition';

/** "80% Cotton, 20% Polyester". Only the first one when it has to be short. */
@Pipe({ name: 'shares', pure: false })
export class SharesPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: readonly Share[] | undefined, length?: 'short'): string {
    if (value === undefined) return '';

    const parts = length ? value.slice(0, 1) : value;
    return parts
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
