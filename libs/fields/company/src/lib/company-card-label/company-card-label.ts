import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Company, readCompany } from '../company';

/** Company on a card, where there is room for a few letters. */
@Component({
  selector: 'field-company-card-label',
  template: ` {{ value()?.name }} `,
})
export class CompanyCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Company | undefined, unknown>(undefined, {
    transform: readCompany,
  });
}
