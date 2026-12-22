import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { readPhoneNumber } from '../phone-number';
import { PhonePipe } from '../phone-pipe';

/** On the page of a listing. A phone calls it, a computer hands it to one. */
@Component({
  selector: 'field-phone-number-display',
  imports: [Icon, Link, PhonePipe],
  template: `
    @if (value(); as number) {
      <a dsLink [href]="'tel:' + number"
        ><ds-icon name="phone" /> {{ number | phone }}</a
      >
    }
  `,
  styles: `
    a {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      white-space: nowrap;
    }
    @media (pointer: coarse) {
      a {
        min-block-size: 44px;
      }
    }
  `,
})
export class PhoneNumberDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readPhoneNumber,
  });
}
