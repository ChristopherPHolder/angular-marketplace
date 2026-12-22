import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Link } from '@marketplace/design-system/link';
import { readPhoneNumber } from '../phone-number';
import { PhonePipe } from '../phone-pipe';

/** Phone number in a table, one line high. */
@Component({
  selector: 'field-phone-number-table-cell',
  imports: [Link, PhonePipe],
  template: `
    @if (value(); as number) {
      <a dsLink look="quiet" [href]="'tel:' + number">{{ number | phone }}</a>
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class PhoneNumberTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readPhoneNumber,
  });
}
