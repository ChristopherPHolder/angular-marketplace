import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readLanguage } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language next to other listings. */
@Component({
  selector: 'field-language-comparison-cell',
  imports: [LanguagePipe],
  template: ` {{ value() | language }} `,
})
export class LanguageComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readLanguage,
  });
}
