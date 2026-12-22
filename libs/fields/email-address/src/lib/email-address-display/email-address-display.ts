import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { readEmailAddress } from '../email-address';

/** Email address on the page of a listing. */
@Component({
  selector: 'field-email-address-display',
  imports: [Icon, Link],
  template: `
    @if (value(); as address) {
      <a dsLink [href]="'mailto:' + address"
        ><ds-icon name="mail" /> {{ address }}</a
      >
    }
  `,
  styles: `
    a {
      overflow-wrap: anywhere;
    }
    @media (pointer: coarse) {
      a {
        display: inline-flex;
        align-items: center;
        gap: var(--space);
        min-block-size: 44px;
      }
    }
  `,
})
export class EmailAddressDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readEmailAddress,
  });
}
