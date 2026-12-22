import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Company, readCompany } from '../company';

/** Company next to other listings. */
@Component({
  selector: 'field-company-comparison-cell',
  template: ` {{ value()?.name }} `,
})
export class CompanyComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Company | undefined, unknown>(undefined, {
    transform: readCompany,
  });
}
