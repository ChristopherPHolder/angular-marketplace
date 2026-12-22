import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Company, readCompany } from '../company';

/** Company in a table, one line high. */
@Component({
  selector: 'field-company-table-cell',
  template: `
    <span [title]="value()?.registration ?? ''">{{ value()?.name }}</span>
  `,
})
export class CompanyTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Company | undefined, unknown>(undefined, {
    transform: readCompany,
  });
}
