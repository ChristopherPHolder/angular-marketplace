import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPhoneNumber } from '../phone-number';
import { PhonePipe } from '../phone-pipe';

/** Phone number on a card, where there is room for a few letters. */
@Component({
  selector: 'field-phone-number-card-label',
  imports: [PhonePipe],
  template: ` {{ value() | phone }} `,
})
export class PhoneNumberCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readPhoneNumber,
  });
}
