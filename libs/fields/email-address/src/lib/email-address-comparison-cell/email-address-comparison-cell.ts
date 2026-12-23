import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readEmailAddress } from '../email-address';

/** Email address where space is short: on a card, or next to other listings. */
@Component({
  selector: 'field-email-address-comparison-cell',
  template: ` {{ value() }} `,
  styles: `
    :host {
      overflow-wrap: anywhere;
    }
  `,
})
export class EmailAddressComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
}
