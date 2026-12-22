import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { convert, formatQuantity } from '@marketplace/toolkit/units';
import { Volume, complete, likeOnTheLabel } from './volume';

/** `{{ value() | volume }}`, and nothing without a value. */
@Pipe({ name: 'volume', pure: false })
export class VolumePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: Volume | undefined,
    usual: string | undefined,
    as?: 'compared',
  ): string {
    if (value === undefined) return '';

    const quantity = likeOnTheLabel(complete(value, usual));
    return formatQuantity(
      as === 'compared' ? convert(quantity, 'l') : quantity,
      this.texts.language(),
    );
  }
}
