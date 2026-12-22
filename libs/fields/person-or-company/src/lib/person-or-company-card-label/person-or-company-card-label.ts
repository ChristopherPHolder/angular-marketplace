import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PersonOrCompany, readPersonOrCompany } from '../person-or-company';

/** Person or company on a card, where there is room for a few letters. */
@Component({
  selector: 'field-person-or-company-card-label',
  template: ` {{ value()?.name }} `,
})
export class PersonOrCompanyCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PersonOrCompany | undefined, unknown>(undefined, {
    transform: readPersonOrCompany,
  });
}
