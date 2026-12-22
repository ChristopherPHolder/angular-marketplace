import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readLanguage } from '../language';
import { LanguagePipe } from '../language-pipe';

/** On a card, by their codes: "DE, EN". Screen readers hear the names. */
@Component({
  selector: 'field-language-card-label',
  imports: [LanguagePipe],
  template: `
    @if (value(); as codes) {
      <span role="img" [attr.aria-label]="codes | language">{{
        codes.join(', ').toUpperCase()
      }}</span>
    }
  `,
})
export class LanguageCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readLanguage,
  });
}
