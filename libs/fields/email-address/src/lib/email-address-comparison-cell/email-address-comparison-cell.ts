import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readEmailAddress } from '../email-address';

/** Email address next to other listings. */
@Component({
  selector: 'field-email-address-comparison-cell',
  template: ` {{ value() }} `,
})
export class EmailAddressComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
}
