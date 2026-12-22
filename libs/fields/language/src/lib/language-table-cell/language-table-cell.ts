import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readLanguage } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language in a table, one line high. */
@Component({
  selector: 'field-language-table-cell',
  imports: [LanguagePipe],
  template: ` {{ value() | language }} `,
})
export class LanguageTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readLanguage,
  });
}
