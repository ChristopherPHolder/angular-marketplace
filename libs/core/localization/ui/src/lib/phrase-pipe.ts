import { Pipe, PipeTransform, inject } from '@angular/core';
import { Phrase, Texts } from '@marketplace/core/localization/util';

/** `{{ problem | phrase }}` for a text that comes with its values. */
@Pipe({ name: 'phrase', pure: false })
export class PhrasePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(phrase: Phrase | null | undefined): string {
    return phrase ? this.texts.phrase(phrase) : '';
  }
}
