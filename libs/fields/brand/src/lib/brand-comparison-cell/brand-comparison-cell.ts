import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Brand, readBrand } from '../brand';

/** Brand next to other listings. */
@Component({
  selector: 'field-brand-comparison-cell',
  template: ` {{ value()?.name }} `,
})
export class BrandComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Brand | undefined, unknown>(undefined, {
    transform: readBrand,
  });
}
