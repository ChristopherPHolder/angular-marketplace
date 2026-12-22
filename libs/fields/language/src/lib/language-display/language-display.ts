import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readLanguage } from '../language';
import { LanguagePipe } from '../language-pipe';

/** On the page of a listing. Each language calls itself what its speakers call it, too. */
@Component({
  selector: 'field-language-display',
  imports: [LanguagePipe],
  template: `
    @if (value()?.length === 1) {
      {{ value() | language }}
    } @else if (value(); as codes) {
      <ul>
        @for (code of codes; track code) {
          <li>{{ code | language }}</li>
        }
      </ul>
    }
  `,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space) calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class LanguageDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readLanguage,
  });
}
