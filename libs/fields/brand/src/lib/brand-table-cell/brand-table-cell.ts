import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Brand, readBrand } from '../brand';

/** Brand in a table, one line high. */
@Component({
  selector: 'field-brand-table-cell',
  template: ` {{ value()?.name }} `,
})
export class BrandTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Brand | undefined, unknown>(undefined, {
    transform: readBrand,
  });
}
