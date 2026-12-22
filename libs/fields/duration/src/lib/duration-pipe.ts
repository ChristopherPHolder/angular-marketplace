import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { durationUnit, writeDuration } from './duration';

/** "1 hr 30 min" for 90 minutes, or "3 weeks". */
@Pipe({ name: 'duration', pure: false })
export class DurationPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: number | undefined,
    unit: string | undefined,
    length: 'long' | 'short' = 'short',
  ): string {
    if (value === undefined) return '';

    return writeDuration(
      value,
      durationUnit(unit),
      this.texts.language(),
      length,
    );
  }
}
