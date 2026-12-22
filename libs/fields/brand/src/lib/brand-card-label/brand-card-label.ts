import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Brand, readBrand } from '../brand';

/** Brand on a card, where there is room for a few letters. */
@Component({
  selector: 'field-brand-card-label',
  template: ` {{ value()?.name }} `,
})
export class BrandCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Brand | undefined, unknown>(undefined, {
    transform: readBrand,
  });
}
