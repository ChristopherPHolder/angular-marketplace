import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readEmailAddress } from '../email-address';

/** Email address on a card, where there is room for a few letters. */
@Component({
  selector: 'field-email-address-card-label',
  template: ` {{ value() }} `,
  styles: `
    :host {
      overflow-wrap: anywhere;
    }
  `,
})
export class EmailAddressCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
}
