import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

interface Choice {
  readonly value: string;
  readonly label: string;
}

/** What a stored value is called: `{{ booking.kind | choice: BOOKING_KIND_OPTIONS }}` */
@Pipe({ name: 'choice', pure: false })
export class ChoicePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(
    value: string | null | undefined,
    choices: readonly Choice[],
  ): string {
    if (!value) return '';
    const label = choices.find((one) => one.value === value)?.label;
    return this.texts.text(label ?? value);
  }
}
