import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { joinWords } from '@marketplace/toolkit/text';
import { writeLanguage } from './language';

/** "German and Italian" for `de` and `it`, in the language of the market. */
@Pipe({ name: 'language', pure: false })
export class LanguagePipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: string | readonly string[] | undefined): string {
    if (value === undefined) return '';

    const language = this.texts.language();
    const codes = typeof value === 'string' ? [value] : value;
    return joinWords(
      codes.map((code) => writeLanguage(code, language)),
      language,
    );
  }
}
