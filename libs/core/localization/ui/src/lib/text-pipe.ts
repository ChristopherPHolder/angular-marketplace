import { Pipe, PipeTransform, inject } from '@angular/core';
import { TextValues, Texts } from '@marketplace/core/localization/util';

/** `{{ 'Add to bag' | text }}` or `{{ '{count} left' | text: { count: 3 } }}` */
@Pipe({ name: 'text', pure: false })
export class TextPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(english: string | null | undefined, values?: TextValues): string {
    return english ? this.texts.text(english, values) : '';
  }
}
