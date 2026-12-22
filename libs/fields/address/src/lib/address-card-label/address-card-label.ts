import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Address, readAddress } from '../address';

/** Only the town on a card: nobody rings before they saw the listing. */
@Component({
  selector: 'field-address-card-label',
  template: ` {{ value()?.town }} `,
})
export class AddressCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Address | undefined, unknown>(undefined, {
    transform: readAddress,
  });
}
