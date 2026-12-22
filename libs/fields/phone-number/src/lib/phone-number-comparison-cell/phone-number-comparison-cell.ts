import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPhoneNumber } from '../phone-number';
import { PhonePipe } from '../phone-pipe';

/** Phone number next to other listings. */
@Component({
  selector: 'field-phone-number-comparison-cell',
  imports: [PhonePipe],
  template: ` {{ value() | phone }} `,
})
export class PhoneNumberComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readPhoneNumber,
  });
}
