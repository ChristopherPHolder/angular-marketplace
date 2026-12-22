import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Address, readAddress } from '../address';

/** Address in a table, one line high. */
@Component({
  selector: 'field-address-table-cell',
  template: `
    @if (value(); as address) {
      {{ address.postcode }} {{ address.town }}
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class AddressTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Address | undefined, unknown>(undefined, {
    transform: readAddress,
  });
}
