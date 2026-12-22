import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Address, readAddress } from '../address';
import { CountryPipe } from '../country-pipe';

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
