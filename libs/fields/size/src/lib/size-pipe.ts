import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** Such as "M", or "EU 42" when the attribute says whose sizes they are. */
@Pipe({ name: 'size', pure: false })
export class SizePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | undefined, system?: string): string {
    if (value === undefined) return '';
    return system ? `${this.texts.text(system)}\u00a0${value}` : value;
  }
}
