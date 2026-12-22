import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Image } from '@marketplace/design-system/image';
import { Brand, readBrand } from '../brand';

/** On the page of a listing: the logo if there is one, or else the name. */
@Component({
  selector: 'field-brand-display',
  imports: [Image],
  template: `
    @if (value(); as brand) {
      @if (brand.logo; as logo) {
        <ds-image fit="contain" [src]="logo" [alt]="brand.name">{{
          brand.name
        }}</ds-image>
      } @else {
        <strong>{{ brand.name }}</strong>
      }
    }
  `,
  styles: `
    ds-image {
      display: block;
      inline-size: 120px;
      block-size: 48px;
    }
  `,
})
export class BrandDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Brand | undefined, unknown>(undefined, {
    transform: readBrand,
  });
}
