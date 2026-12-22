import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PersonOrCompany, readPersonOrCompany } from '../person-or-company';

/** Person or company in a table, one line high. */
@Component({
  selector: 'field-person-or-company-table-cell',
  template: `
    <span [title]="value()?.registration ?? ''">{{ value()?.name }}</span>
  `,
})
export class PersonOrCompanyTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PersonOrCompany | undefined, unknown>(undefined, {
    transform: readPersonOrCompany,
  });
}
