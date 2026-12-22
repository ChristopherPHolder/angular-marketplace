import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Link } from '@marketplace/design-system/link';
import { readEmailAddress } from '../email-address';

/** Email address in a table, one line high. */
@Component({
  selector: 'field-email-address-table-cell',
  imports: [Link],
  template: `
    @if (value(); as address) {
      <a dsLink look="quiet" [href]="'mailto:' + address">{{ address }}</a>
    }
  `,
})
export class EmailAddressTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
}
