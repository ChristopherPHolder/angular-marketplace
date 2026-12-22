import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';

/** The first two, and how many more there are: "vintage, handmade +3". */
@Pipe({ name: 'few', pure: false })
export class FewPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: readonly string[] | undefined, most = 2): string {
    if (value === undefined) return '';

    const shown = value
      .slice(0, most)
      .map((word) => this.texts.text(word))
      .join(', ');
    const more = value.length - most;
    return more > 0 ? `${shown} +${more}` : shown;
  }
}
