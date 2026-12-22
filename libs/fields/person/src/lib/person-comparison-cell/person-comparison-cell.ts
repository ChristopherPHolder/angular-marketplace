import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Person, readPerson } from '../person';

/** Person next to other listings. */
@Component({
  selector: 'field-person-comparison-cell',
  imports: [TextPipe],
  template: `
    @if (value(); as person) {
      {{ person.name }}
      @if (person.role; as role) {
        <span class="role">({{ role | text }})</span>
      }
    }
  `,
  styles: `
    .role {
      color: var(--color-text-muted);
    }
  `,
})
export class PersonComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Person | undefined, unknown>(undefined, {
    transform: readPerson,
  });
}
