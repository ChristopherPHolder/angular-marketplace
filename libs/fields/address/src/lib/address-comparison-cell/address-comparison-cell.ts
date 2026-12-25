import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { CountryPipe } from '@marketplace/fields/shared';
import { Address, readAddress } from '../address';

/** Address next to other listings. */
@Component({
  selector: 'field-address-comparison-cell',
  imports: [CountryPipe],
  template: `
    @if (value(); as address) {
      {{ address.town }}, {{ address.country | country }}
    }
  `,
})
export class AddressComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Address | undefined, unknown>(undefined, {
    transform: readAddress,
  });
}
