import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PersonOrCompany, readPersonOrCompany } from '../person-or-company';

/** Person or company next to other listings. */
@Component({
  selector: 'field-person-or-company-comparison-cell',
  imports: [TextPipe],
  template: `
    @if (value(); as one) {
      {{ one.name }}
      @if (one.role; as role) {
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
export class PersonOrCompanyComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PersonOrCompany | undefined, unknown>(undefined, {
    transform: readPersonOrCompany,
  });
}
