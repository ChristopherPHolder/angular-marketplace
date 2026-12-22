import { Pipe, PipeTransform, inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import { joinWords } from '@marketplace/toolkit/text';
import { Certificate } from './certificate';

/** Their names: "Organic and Fair trade". */
@Pipe({ name: 'certificates', pure: false })
export class CertificatesPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(value: readonly Certificate[] | undefined): string {
    if (value === undefined) return '';

    return joinWords(
      value.map(({ name }) => this.texts.text(name)),
      this.texts.language(),
    );
  }
}
